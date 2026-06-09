/* eslint-disable react/display-name */
import { Html } from '@react-three/drei';
import React, { useMemo } from 'react';

import { useCameraStore } from '../../helper/CameraStore';

const BoardOverlay = React.memo(() => {
    const cameraState = useCameraStore((state) => state.cameraState);

    const isBoard = useMemo(() => cameraState === 'displayBoard', [cameraState]);

    return (
        <group>
            {isBoard && (
                <Html
                    transform
                    occlude="blending"
                    rotation-y={Math.PI / 2}
                    distanceFactor={1.4}
                    position={[-5.2, 2.95, -1.95]}
                    zIndexRange={[2, 1]}
                >
                    <div style={{
                        width: '448px',
                        height: '256px',
                        background: 'linear-gradient(135deg, #1a1410 0%, #2a1f14 100%)',
                        border: '2px solid rgba(212, 165, 116, 0.3)',
                        borderRadius: '8px',
                        padding: '24px 28px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                        color: '#f0e0c0',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        boxShadow: '0 0 30px rgba(212, 165, 116, 0.1)',
                        overflow: 'hidden',
                    }}>
                        <h2 style={{
                            margin: '0 0 4px 0',
                            fontSize: '22px',
                            fontWeight: 700,
                            color: '#d4a574',
                        }}>
                            Hengchao (Derrick) Wang
                        </h2>
                        <p style={{
                            margin: '0 0 16px 0',
                            fontSize: '12px',
                            color: '#8a7a60',
                            lineHeight: 1.5,
                        }}>
                            Full-Stack Developer · Cloud & AI Enthusiast
                        </p>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '6px 16px',
                            fontSize: '11px',
                            color: '#a09080',
                            lineHeight: 1.6,
                        }}>
                            <div>🟢 Eco Bottle</div>
                            <div>🔴 BUPT COVID Action</div>
                            <div>🟡 Flask Earthquake</div>
                            <div>🟣 Flask User Mgmt</div>
                            <div>🔵 Report Generator</div>
                            <div>🩷 Review Rating</div>
                        </div>
                        <div style={{
                            marginTop: '14px',
                            display: 'flex',
                            gap: '10px',
                            fontSize: '10px',
                            color: '#6a5a4a',
                        }}>
                            <span>github.com/hensby</span>
                            <span>·</span>
                            <span>linkedin.com/in/hengchaowang</span>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    );
});

export default BoardOverlay;
