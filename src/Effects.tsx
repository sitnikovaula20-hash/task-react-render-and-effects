import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const [message, setMessage] = useState<number | null>(null);

    useEffect(() => {
        setMessage(null);

        const callback = (message: number) => {
            setMessage(message);
        };

        subscribe(props.sourceId, callback);

        return () => {
            unsubscribe(props.sourceId, callback);
        };
    }, [props.sourceId]);

    return <div>{`${props.sourceId}: ${message === null ? -1 : message}`}</div>;
}
