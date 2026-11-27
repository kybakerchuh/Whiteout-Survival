import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export interface PlayerProfileData {
  uid: string;
  displayName: string;
  highScore: number;
  highestWave: number;
  bestKills: number;
  ostCorrectTotal: number;
  ostAnsweredTotal: number;
  masteredIds: string[];
}

export interface LeaderboardEntryData {
  uid: string;
  displayName: string;
  highScore: number;
  highestWave: number;
  ostCorrectTotal: number;
}

function sanitizeDisplayName(user: User): string {
  const raw = (user.displayName || user.email?.split('@')[0] || 'Arctic Survivor').trim();
  return raw.slice(0, 80) || 'Arctic Survivor';
}

export async function loadOrCreatePlayerProfile(user: User): Promise<PlayerProfileData> {
  const path = `players/${user.uid}`;
  const docRef = doc(db, 'players', user.uid);
  try {
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const d = snap.data();
      return {
        uid: user.uid,
        displayName: String(d.displayName || sanitizeDisplayName(user)),
        highScore: Number(d.highScore || 0),
        highestWave: Math.max(1, Number(d.highestWave || 1)),
        bestKills: Number(d.bestKills || 0),
        ostCorrectTotal: Number(d.ostCorrectTotal || 0),
        ostAnsweredTotal: Number(d.ostAnsweredTotal || 0),
        masteredIds: Array.isArray(d.masteredIds) ? d.masteredIds.slice(0, 120) : [],
      };
    }

    const initial: PlayerProfileData = {
      uid: user.uid,
      displayName: sanitizeDisplayName(user),
      highScore: 0,
      highestWave: 1,
      bestKills: 0,
      ostCorrectTotal: 0,
      ostAnsweredTotal: 0,
      masteredIds: [],
    };

    await setDoc(docRef, {
      ...initial,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const lbRef = doc(db, 'leaderboard', user.uid);
    await setDoc(lbRef, {
      uid: user.uid,
      displayName: initial.displayName,
      highScore: 0,
      highestWave: 1,
      ostCorrectTotal: 0,
      isPublic: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return initial;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveRunProgress(
  user: User,
  currentProfile: PlayerProfileData,
  run: {
    score: number;
    wave: number;
    kills: number;
    ostCorrectDelta: number;
    ostAnsweredDelta: number;
    masteredIds: string[];
  }
): Promise<PlayerProfileData> {
  const path = `players/${user.uid}`;
  const displayName = sanitizeDisplayName(user);
  const clampedScore = Math.max(0, Math.min(10000000, Math.round(run.score)));
  const clampedWave = Math.max(1, Math.min(9999, Math.round(run.wave)));
  const clampedKills = Math.max(0, Math.min(999999, Math.round(run.kills)));
  const nextHighScore = Math.max(currentProfile.highScore, clampedScore);
  const nextHighestWave = Math.max(currentProfile.highestWave, clampedWave);
  const nextBestKills = Math.max(currentProfile.bestKills, clampedKills);
  const nextOstCorrect = Math.min(999999, currentProfile.ostCorrectTotal + Math.max(0, run.ostCorrectDelta));
  const nextOstAnswered = Math.min(999999, currentProfile.ostAnsweredTotal + Math.max(0, run.ostAnsweredDelta));
  const boundedMastered = Array.from(new Set(run.masteredIds)).slice(0, 120);

  const updated: PlayerProfileData = {
    uid: user.uid,
    displayName,
    highScore: nextHighScore,
    highestWave: nextHighestWave,
    bestKills: nextBestKills,
    ostCorrectTotal: nextOstCorrect,
    ostAnsweredTotal: nextOstAnswered,
    masteredIds: boundedMastered,
  };

  try {
    const playerRef = doc(db, 'players', user.uid);
    await updateDoc(playerRef, {
      displayName: updated.displayName,
      highScore: updated.highScore,
      highestWave: updated.highestWave,
      bestKills: updated.bestKills,
      ostCorrectTotal: updated.ostCorrectTotal,
      ostAnsweredTotal: updated.ostAnsweredTotal,
      masteredIds: updated.masteredIds,
      updatedAt: serverTimestamp(),
    });

    const lbRef = doc(db, 'leaderboard', user.uid);
    const lbSnap = await getDoc(lbRef);
    if (lbSnap.exists()) {
      await updateDoc(lbRef, {
        displayName: updated.displayName,
        highScore: updated.highScore,
        highestWave: updated.highestWave,
        ostCorrectTotal: updated.ostCorrectTotal,
        isPublic: true,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(lbRef, {
        uid: user.uid,
        displayName: updated.displayName,
        highScore: updated.highScore,
        highestWave: updated.highestWave,
        ostCorrectTotal: updated.ostCorrectTotal,
        isPublic: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    return updated;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeLeaderboard(
  onUpdate: (entries: LeaderboardEntryData[]) => void,
  onError?: (err: Error) => void
) {
  const path = 'leaderboard';
  const q = query(
    collection(db, path),
    where('isPublic', '==', true),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const rows: LeaderboardEntryData[] = snapshot.docs
        .map((d) => {
          const data = d.data();
          return {
            uid: String(data.uid || d.id),
            displayName: String(data.displayName || 'Survivor'),
            highScore: Number(data.highScore || 0),
            highestWave: Number(data.highestWave || 1),
            ostCorrectTotal: Number(data.ostCorrectTotal || 0),
          };
        })
        .sort((a, b) => b.highScore - a.highScore)
        .slice(0, 10);
      onUpdate(rows);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}
