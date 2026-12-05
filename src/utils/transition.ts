export const postTransitionName = (id: string) => `post-${id.replace(/[^a-zA-Z0-9_-]/g, '-')}`;

export const storyTransitionName = (id: string) => `story-${id.replace(/[^a-zA-Z0-9_-]/g, '-')}`;

export const storyPlateTransitionName = (id: string) => `story-plate-${id.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
