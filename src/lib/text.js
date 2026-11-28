/** Long project names need a smaller display size so they wrap neatly instead of filling the card. */
export const nameSize = (name) => (name.length > 14 ? 'is-long' : '');
