import { Router, Request, Response, NextFunction } from 'express';

const router = Router();
const BACKEND_API_URL = 'http://localhost:8080/api/tasks';

// GET: Fetch all tasks from Java Spring Boot and render the HTML workspace
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const response = await fetch(BACKEND_API_URL);
        if (!response.ok) throw new Error('Failed to pull tasks from Java service.');

        const tasks = await response.json();
        res.render('index', { tasks });
    } catch (error) {
        next(error);
    }
});

// POST: Create a task from the HTML Form data
router.post('/tasks/create', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { title, description, dueDateTime } = req.body;

        // 1. Convert the date string into the EXACT structure Java LocalDateTime expects (NO trailing Z)
        let formattedDateString = null;
        if (dueDateTime) {
            const isoString = new Date(dueDateTime).toISOString(); // '2026-11-20T21:44:00.000Z'
            formattedDateString = isoString.endsWith('Z') ? isoString.slice(0, -1) : isoString; // '2026-11-20T21:44:00.000'
        }

        // 2. Map payload cleanly matching CreateTaskRequest.java parameters
        const taskPayload = {
            title: title ? title.trim() : '',
            description: description || '',
            status: 'TODO', // Aligned to your newly updated Enum value!
            dueDateTime: formattedDateString // Aligned to Java camelCase property mapping
        };

        const response = await fetch(BACKEND_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskPayload)
        });

        if (!response.ok) {
            // 3. FORCE write the actual Spring Boot validation message to the console window
            const rawErrorText = await response.text();
            console.error('=========================================');
            console.error('🔥 ACTUAL SPRING BOOT VALIDATION ERROR:');
            console.error(rawErrorText);
            console.error('=========================================');

            const tasksResponse = await fetch(BACKEND_API_URL);
            return res.render('index', {
                // Surface the actual error string to the caseworker view
                error: `Validation Failed: ${rawErrorText || 'Check constraints'}`,
                tasks: tasksResponse.ok ? await tasksResponse.json() : []
            });
        }

        // Success redirect loop
        return res.redirect('/');
    } catch (error) {
        next(error);
    }
});


// POST: Progress task status (TODO -> IN_PROGRESS -> COMPLETED)
router.post('/tasks/:id/advance', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { currentStatus } = req.body;

        const nextStatus = currentStatus === 'TODO' ? 'IN_PROGRESS' : 'COMPLETED';

        await fetch(`${BACKEND_API_URL}/${id}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: nextStatus })
        });

        res.redirect('/');
    } catch (error) {
        next(error);
    }
});

// POST: Delete a task out of persistence storage
router.post('/tasks/:id/delete', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        await fetch(`${BACKEND_API_URL}/${id}`, { method: 'DELETE' });
        res.redirect('/');
    } catch (error) {
        next(error);
    }
});

export default router;
