import React, { useState } from 'react';
import { invoke } from '@forge/bridge';

interface CommentsResponse {
    issueKey: string;
    totalComments: number;
}

function App() {
    const [info, setInfo] = useState<CommentsResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const handleLoadComments = async () => {
        setLoading(true);
        try {
            const result = await invoke<CommentsResponse>('getCommentsCount');
            setInfo(result as CommentsResponse);
        } catch (error) {
            console.error('Fehler beim Laden der Kommentare:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '8px 0', fontFamily: 'sans-serif' }}>
            <button
                onClick={handleLoadComments}
                disabled={loading}
                style={{
                    backgroundColor: '#0052CC',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px 14px',
                    cursor: 'pointer',
                    fontWeight: 500,
                }}
            >
                {loading ? 'Wird geladen...' : 'Kommentare zählen'}
            </button>

            {info && (
                <p style={{ marginTop: '10px', fontSize: '14px' }}>
                    Vorgang <strong>{info.issueKey}</strong>: Anzahl der Kommentare –{' '}
                    <strong>{info.totalComments}</strong>
                </p>
            )}
        </div>
    );
}

export default App;
