import React, { useMemo } from 'react';
import type { SceneItem } from '../../lib/types';
import { SCENE_VISUAL_REGISTRY } from './registry';

interface ScenePlayerProps {
  scenes: SceneItem[];
  time: number;
  playing: boolean;
  showCaptions?: boolean;
}

export const ScenePlayer: React.FC<ScenePlayerProps> = ({ scenes, time, playing, showCaptions = true }) => {
  const activeScene = useMemo(() => {
    if (!scenes.length) return null;
    let current = scenes[0];
    for (const sc of scenes) {
      if (sc.at <= time) {
        current = sc;
      } else {
        break;
      }
    }
    return current;
  }, [scenes, time]);

  if (!activeScene) return null;

  return (
    <div className="w-full flex flex-col gap-2" data-testid="scene-player" data-active-scene={activeScene.id}>
      {/* Top scene chip indicator (display-only in phase 1) */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5" aria-label="Scene progress">
          {scenes.map((sc) => {
            const isActive = sc.id === activeScene.id;
            return (
              <span
                key={sc.id}
                className={`inline-flex items-center justify-center h-6 px-2.5 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'
                }`}
              >
                {sc.index}
              </span>
            );
          })}
        </div>
        <span className="text-xs text-slate-400 font-medium">
          Scene {activeScene.index} / {scenes.length}
        </span>
      </div>

      {/* Stacked absolute layers for 200ms cross-fade inside stage visual box */}
      <div className="relative w-full h-[328px] rounded-2xl border border-slate-200 bg-white overflow-hidden" data-testid="scene-visual-box">
        <style>{`
          @keyframes sceneEnter {
            from { opacity: 0; transform: translateY(10px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes conveyorMove {
            0% { transform: translateX(0); }
            100% { transform: translateX(48px); }
          }
          @keyframes magnifierSweep {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(80px); }
          }
          @keyframes floatPulse {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          @keyframes clockSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .scene-enter { animation: sceneEnter 450ms ease-out both; }
          .anim-conveyor { animation: conveyorMove 1.6s linear infinite; }
          .anim-sweep { animation: magnifierSweep 2.2s ease-in-out infinite; }
          .anim-float { animation: floatPulse 1.8s ease-in-out infinite; }
          .anim-spin { animation: clockSpin 3s linear infinite; transform-origin: center; }
        `}</style>
        {scenes.map((sc) => {
          const isActive = sc.id === activeScene.id;
          const VisualComponent = SCENE_VISUAL_REGISTRY[sc.visual];
          return (
            <div
              key={sc.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-200 ${
                isActive ? 'opacity-100 z-10 scene-enter' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {VisualComponent ? (
                <VisualComponent playing={playing && isActive} params={sc.visualParams} />
              ) : (
                <div className="text-sm text-slate-400">Missing visual: {sc.visual}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Active scene caption (<= 20 words, max 1 line) */}
      {showCaptions && (
        <div className="w-full text-center px-4 py-2 rounded-xl bg-slate-50 border border-slate-200/80">
          <p className="text-base font-semibold text-slate-800 leading-snug truncate" data-testid="scene-caption">
            {activeScene.caption}
          </p>
        </div>
      )}
    </div>
  );
};
