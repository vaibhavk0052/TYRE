import { db } from '../firebase';
import { ref, push, serverTimestamp } from 'firebase/database';

export const logActivity = async (action, detail, type) => {
  try {
    const activityRef = ref(db, 'recentActivity');
    await push(activityRef, {
      action,
      detail,
      type,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error('Error logging activity:', error);
  }
};
