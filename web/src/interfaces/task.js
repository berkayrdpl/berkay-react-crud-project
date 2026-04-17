/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} category
 * @property {string} description
 * @property {boolean} completed
 */

export const createEmptyTask = () => ({
  id: 0,
  title: '',
  category: 'Genel',
  description: '',
  completed: false,
});
