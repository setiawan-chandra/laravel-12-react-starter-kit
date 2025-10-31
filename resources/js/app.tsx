import '../css/app.css';

import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';
import { toast } from 'sonner';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        // Handle flash messages from Inertia
        router.on('success', (event) => {
            const flash = event.detail.page.props.flash as any;

            console.log('Flash received:', flash); // Debug

            // Handle custom ResponseHelper format (type + message)
            if (flash?.type && flash?.message) {
                console.log('Showing toast:', flash.type, flash.message); // Debug
                switch (flash.type) {
                    case 'success':
                        toast.success(flash.message);
                        break;
                    case 'error':
                        toast.error(flash.message);
                        break;
                    case 'info':
                        toast.info(flash.message);
                        break;
                    case 'warning':
                        toast.warning(flash.message);
                        break;
                }
            }
        });

        root.render(
            <StrictMode>
                <App {...props} />
            </StrictMode>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
