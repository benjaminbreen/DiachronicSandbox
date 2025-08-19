import React from 'react';
import { useAppState } from '../hooks/useAppState';

const ToggleIcon2D = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V3zm2 2v2h2V5H5zm4 0v2h2V5H9zm4 0v2h2V5h-2zM5 9v2h2V9H5zm4 0v2h2V9H9zm4 0v2h2V9h-2z" clipRule="evenodd" />
    </svg>
);

const ToggleIcon3D = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a.75.75 0 01.75.75V4.5h4.16l2.37-2.37a.75.75 0 111.06 1.06L15.97 5.56l2.37 2.37a.75.75 0 11-1.06 1.06L14.91 6.62l-2.75 4.51V15a.75.75 0 01-1.5 0v-3.87l-2.75-4.51-2.37 2.37a.75.75 0 11-1.06-1.06l2.37-2.37L2.94 4.56a.75.75 0 01-1.06-1.06L4.25 1.13a.75.75 0 011.06 1.06L7.69 4.5H10V2.75A.75.75 0 0110 2zM4.75 16.5a.75.75 0 01.75-.75h9a.75.75 0 010 1.5h-9a.75.75 0 01-.75-.75z" />
    </svg>
);


function ViewToggle() {
    const { state, dispatch } = useAppState();

    return (
        <div className="flex bg-stone-200 rounded-lg p-1">
            <button
                onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: '2d' })}
                className={`px-3 py-1 text-sm font-semibold rounded-md flex items-center gap-2 transition-colors ${
                    state.viewMode === '2d' ? 'bg-white text-blue-600 shadow' : 'text-stone-600 hover:bg-stone-300'
                }`}
            >
                <ToggleIcon2D />
                2D
            </button>
            <button
                onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: '3d' })}
                className={`px-3 py-1 text-sm font-semibold rounded-md flex items-center gap-2 transition-colors ${
                    state.viewMode === '3d' ? 'bg-white text-blue-600 shadow' : 'text-stone-600 hover:bg-stone-300'
                }`}
            >
                <ToggleIcon3D />
                3D
            </button>
        </div>
    );
}

export default ViewToggle;
