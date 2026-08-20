import { db, DEFAULT_PROFILE } from './db';
import { ExportDataPackage } from '../types/user';

/**
 * Exports full user progress to a downloadable JSON file
 */
export async function exportProgressToJson(): Promise<void> {
  const profile = (await db.profile.get(DEFAULT_PROFILE.id)) || DEFAULT_PROFILE;
  const lessonProgress = await db.lessonProgress.toArray();
  const mistakes = await db.mistakes.toArray();

  const dataPackage: ExportDataPackage = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    profile,
    lessonProgress,
    mistakes,
  };

  const jsonString = JSON.stringify(dataPackage, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  const dateStr = new Date().toISOString().split('T')[0];
  a.download = `CatalanQuest_Backup_${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Imports progress data from a JSON string, validating the schema
 */
export async function importProgressFromJson(jsonString: string): Promise<{ success: boolean; message: string }> {
  try {
    const data: Partial<ExportDataPackage> = JSON.parse(jsonString);

    if (!data.profile || !Array.isArray(data.lessonProgress) || !Array.isArray(data.mistakes)) {
      return { success: false, message: 'Format de fitxer de còpia de seguretat no vàlid.' };
    }

    await db.transaction('rw', db.profile, db.lessonProgress, db.mistakes, async () => {
      // Clear current data
      await db.profile.clear();
      await db.lessonProgress.clear();
      await db.mistakes.clear();

      // Restore profile
      await db.profile.put(data.profile!);

      // Restore lesson progress
      if (data.lessonProgress && data.lessonProgress.length > 0) {
        await db.lessonProgress.bulkPut(data.lessonProgress);
      }

      // Restore mistakes
      if (data.mistakes && data.mistakes.length > 0) {
        await db.mistakes.bulkPut(data.mistakes);
      }
    });

    return { success: true, message: 'Progrés restaurat amb èxit!' };
  } catch (error) {
    console.error('Error importing backup:', error);
    return { success: false, message: `Error en restaurar: ${(error as Error).message}` };
  }
}

/**
 * Resets all user progress and restores default state
 */
export async function resetAllProgress(): Promise<void> {
  await db.transaction('rw', db.profile, db.lessonProgress, db.mistakes, async () => {
    await db.profile.clear();
    await db.lessonProgress.clear();
    await db.mistakes.clear();
    await db.profile.put(DEFAULT_PROFILE);
  });
}
