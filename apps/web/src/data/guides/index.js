import railway from './railway.js';
import banking from './banking.js';
import ssc, { je } from './ssc.js';
import upsc, { defence } from './upsc.js';
import teaching from './education.js';
import police from './police.js';
import specialist from './specialist.js';

export const handbooks = {
    ...specialist, railway, banking, ssc, upsc, defence, teaching, police,
    'technical-jobs': [je('Government Junior Engineer')],
    'clerk-jobs': [...specialist['clerk-jobs'], je('Government Junior Engineer')],
};

// Preserve existing display order and permalinks. Only genuinely new titles need a group.
export function populateHandbooks(categories) {
    for (const category of categories) {
        const entries = new Map(handbooks[category.slug]?.map(entry => [entry.title, entry]));
        for (const group of category.groups) {
            group.posts = group.posts.map(post => {
                const entry = entries.get(post.title);
                if (!entry) return post;
                entries.delete(post.title);
                return { ...post, ...entry, searchText: [post.searchText, entry.searchText].filter(Boolean).join(' ') };
            });
        }
        for (const entry of entries.values()) {
            let group = category.groups.find(row => row.name === entry.group);
            if (!group) {
                group = { name: entry.group, posts: [] };
                category.groups.push(group);
            }
            group.posts.push(entry);
        }
    }
    return categories;
}
