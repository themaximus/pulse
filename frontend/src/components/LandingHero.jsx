import React from 'react';

// Sample tasks shown in the decorative card fan next to the slogan.
const FAN_TASKS = [
  { column: 'Предстоящие', color: '#8b949e', title: 'Сохранения в облако', diff: 2, sub: '0/3' },
  { column: 'Предстоящие', color: '#8b949e', title: 'Система крафта', diff: 3, sub: '1/5' },
  { column: 'В работе', color: '#d29922', title: 'Инвентарь 6×4', diff: 1, sub: '2/4' },
  { column: 'В работе', color: '#d29922', title: 'Рывок и подкат', diff: 2, sub: '3/4' },
  { column: 'Готово', color: '#3fb950', title: 'Смена дня и ночи', diff: 2, sub: '4/4' }
];

// Feature cards, laid out like task cards: column label, title, text, stars.
const FEATURES = [
  { column: 'Доски', color: '#58a6ff', icon: 'space_dashboard', diff: 1, title: 'Мульти-доски', text: 'Создавайте отдельные пространства для разных фич и подсистем игры.' },
  { column: 'Синхронизация', color: '#3fb950', icon: 'cloud_sync', diff: 2, title: 'Онлайн и офлайн', text: 'Переключайте доски между сервером и локальным хранилищем браузера в один клик.' },
  { column: 'Оценка', color: '#d29922', icon: 'grade', diff: 3, title: 'Сложность механик', text: 'Оценивайте трудоёмкость фич от 1 до 3 звёзд с индивидуальными акцентами.' },
  { column: 'Карточки', color: '#a371f7', icon: 'layers', diff: 2, title: 'Умные стопки', text: 'Удерживайте карточку 2 секунды при перетаскивании, чтобы объединить в стопку.' }
];

export default function LandingHero({ currentUser, onOpenAuth, onOpenWorkspace, onCreateBoard }) {
  return (
    <section className="hero-section-wrapper">
      <div className="hero-container-inner">
        <div className="hero-top-row">
          <h1 className="hero-slogan">
            <span>Организуйте</span> бэклог геймдева, <span>отслеживайте</span> сложность задач, <span>распределяйте</span> процессы и <span>делитесь</span> досками в&nbsp;один клик.
          </h1>

          <div className="hero-fan" aria-hidden="true">
            {FAN_TASKS.map((t) => (
              <div key={t.title} className="hero-fan-card">
                <div className="fan-col">
                  <span className="fan-dot" style={{ background: t.color }} />
                  {t.column}
                </div>
                <div className="fan-title">{t.title}</div>
                <div className="fan-lines">
                  <span style={{ width: '90%' }} />
                  <span style={{ width: '65%' }} />
                </div>
                <div className="fan-foot">
                  <span className="fan-stars">
                    {[1, 2, 3].map((s) => <span key={s} className={s <= t.diff ? 'on' : ''}>★</span>)}
                  </span>
                  <span className="fan-sub">{t.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Primary welcome block, styled as a task card */}
        <div className="hero-welcome-card task-style">
          {!currentUser ? (
            <>
              <div className="ts-col"><span className="ts-dot" style={{ background: '#3fb950' }} />Старт</div>
              <h3 className="ts-title">Начните работу прямо сейчас</h3>
              <p className="ts-desc">Войдите в учётную запись для работы в онлайн-режиме или используйте локальные офлайн-доски.</p>
              <div className="ts-foot">
                <div className="hero-actions">
                  <button className="btn-hero-primary" onClick={onOpenAuth}>
                    <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', marginRight: '6px' }}>key</span>
                    Войти в учётную запись
                  </button>
                  <button className="btn-hero-secondary" onClick={onOpenAuth}>
                    Продолжить без аккаунта
                  </button>
                </div>
                <span className="ts-sub">0/2</span>
              </div>
            </>
          ) : (
            <>
              <div className="ts-col"><span className="ts-dot" style={{ background: '#3fb950' }} />С возвращением</div>
              <h3 className="ts-title">{currentUser.name || currentUser.username || 'Разработчик'}, всё готово к работе</h3>
              <p className="ts-desc">Ваши рабочие пространства и задачи синхронизированы.</p>
              <div className="ts-foot">
                <div className="hero-actions">
                  <button className="btn-hero-primary" onClick={onOpenWorkspace}>
                    <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', marginRight: '6px' }}>rocket_launch</span>
                    Перейти к задачам
                  </button>
                  {typeof onCreateBoard === 'function' && (
                    <button className="btn-hero-secondary" onClick={onCreateBoard}>
                      <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', marginRight: '6px' }}>add</span>
                      Создать доску
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Feature cards, styled as task cards */}
        <div className="hero-features-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card task-style">
              <div className="ts-col"><span className="ts-dot" style={{ background: f.color }} />{f.column}</div>
              <div className="ts-title">{f.title}</div>
              <div className="ts-desc">{f.text}</div>
              <div className="ts-foot ts-foot-end">
                <span className="ts-sub">
                  <span className="material-symbols-outlined">{f.icon}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
