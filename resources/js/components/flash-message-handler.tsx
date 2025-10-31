import { useEffect } from 'react';
import { router } from '@inertiajs/react';
import { showToast } from './toast-notification';

type FlashMessage = {
    type?: 'success' | 'error' | 'info' | 'warning';
    message?: string;
};

export function FlashMessageHandler() {
    useEffect(() => {
        const handleFlash = (event: any) => {
            const flash = event.detail.page.props.flash as FlashMessage | undefined;

            if (flash?.message && flash?.type) {
                showToast(flash.type, flash.message);
            }
        };

        // Listen to both success and error events
        const unsubscribeSuccess = router.on('success', handleFlash);
        const unsubscribeError = router.on('error', handleFlash);

        return () => {
            unsubscribeSuccess();
            unsubscribeError();
        };
    }, []);

    return null;
}
