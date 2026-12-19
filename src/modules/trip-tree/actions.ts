import { edits, type Command } from '../../core/commands';
import type { ModuleContext } from '../../core/module';
import type { TripStore } from '../../core/store';
import { deleteRouteCommand, routeImportedPlaces } from '../../lib/route-edits';

/** Soft-deletes a stage and everything in it. */
export function deleteStage(store: TripStore, id: string, label: string): Command {
  const segments = store.list('segment', (s) => s.stageId === id);
  const groups = store.list('group', (g) => g.stageId === id);
  return {
    label,
    changes: [...segments.map((s) => edits.remove(store, s.id)), ...groups.map((g) => edits.remove(store, g.id)), edits.remove(store, id)],
  };
}

/**
 * Deletes a route, then offers to delete the places that came in the same files as its segments
 * (and in no file still used by another route).
 */
export function deleteRoute(ctx: ModuleContext, id: string): void {
  const { store, t, ui, commands } = ctx;
  const places = routeImportedPlaces(store, id);
  commands.run(deleteRouteCommand(store, id, t('cmd.deleteRoute')));
  if (!places.length) return;
  ui.notify(t('route.importedPlaces', { n: places.length }), 'info', 15000, {
    label: t('route.deleteImportedPlaces'),
    run: () => {
      const left = places.filter((p) => store.get(p.id, 'poi'));
      if (left.length) commands.run({ label: t('cmd.deletePlaces'), changes: left.map((p) => edits.remove(store, p.id)) });
    },
  });
}
