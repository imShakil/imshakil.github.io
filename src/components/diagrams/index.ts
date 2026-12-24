import CloudsDiagram from './CloudsDiagram.astro';
import DwarixDiagram from './DwarixDiagram.astro';
import EpicBookDiagram from './EpicBookDiagram.astro';
import SindukDiagram from './SindukDiagram.astro';

/** Animated drawings by project slug; a project without one is fine */
export const diagrams: Record<string, typeof DwarixDiagram | undefined> = {
  dwarix: DwarixDiagram,
  'clouds-in-click': CloudsDiagram,
  sinduk: SindukDiagram,
  epicbook: EpicBookDiagram,
};
