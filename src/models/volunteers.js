
import db from './db.js';

// Add a user as a volunteer for a project
export const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO public.project_volunteer (user_id, project_id)
        VALUES ($1, $2)
        ON CONFLICT (user_id, project_id) DO NOTHING
    `;

    await db.query(query, [userId, projectId]);
};

// Remove a user from a project
export const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM public.project_volunteer
        WHERE user_id = $1 AND project_id = $2
    `;

    await db.query(query, [userId, projectId]);
};

// Get all projects a user has volunteered for
export const getUserVolunteerProjects = async (userId) => {
    const query = `
        SELECT
            p.project_id,
            p.title,
            p.description,
            p.location,
            p.date
        FROM public.project p
        JOIN public.project_volunteer pv
            ON p.project_id = pv.project_id
        WHERE pv.user_id = $1
        ORDER BY p.date ASC
    `;

    const result = await db.query(query, [userId]);
    return result.rows;
};

export const isUserVolunteering = async (userId, projectId) => {
    const result = await db.query(
        `SELECT 1
         FROM public.project_volunteer
         WHERE user_id = $1 AND project_id = $2`,
        [userId, projectId]
    );

    return result.rows.length > 0;
};