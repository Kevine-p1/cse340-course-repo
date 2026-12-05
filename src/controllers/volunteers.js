
import {
    addVolunteer,
    removeVolunteer,
    isUserVolunteering,
} from '../models/volunteers.js';

// Register the logged-in user as a volunteer
export const processVolunteerSignup = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;
        const projectId = Number(req.params.projectId);

        await addVolunteer(userId, projectId);

        req.flash('success', 'You are now volunteering for this project!');
        return res.redirect(`/project/${projectId}`);

    } catch (error) {
        next(error);
    }
};

// Remove the logged-in user from a project
export const processVolunteerRemoval = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;
        const projectId = Number(req.params.projectId);

        await removeVolunteer(userId, projectId);

        req.flash('success', 'You have been removed from this project.');
        return res.redirect('/dashboard');

    } catch (error) {
        next(error);
    }
};
