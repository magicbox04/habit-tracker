import { describe, it, expect } from 'vitest'
import { getDayStatus } from './getDayStatus'



describe('getDayStatus', () => {
    it('if there is no habit, return class no-habit', () => {
        const habits = [];
        expect(getDayStatus(habits, 'Mon', '2026-11-23')).toBe('habit-no-habit-circle');
    });

    it('if there is no habit finished, it should appear empty circle', () => {
        const habits = [
            { id: 1, name: 'A', expectedDays: ['Mon'], completedDates: [] }
        ];
        const result = getDayStatus(habits, 'Mon', '2026-11-23');
        expect(result).toBe('habit-empty-circle');
    });

    it('if there is partial habit finished, it should appear partial circle', () => {
        const habits = [
            { id: 1, name: 'A', expectedDays: ['Mon'], completedDates: ['2026-11-23'] },
            { id:2, name: 'B', expectedDays:['Mon'], completedDates: []}
        ];
        const result = getDayStatus(habits, 'Mon', '2026-11-23');
        expect(result).toBe('habit-partial-circle');
    });

    it('if there is fully habit finished, it should appear full circle', () => {
        const habits = [
            { id: 1, name: 'A', expectedDays: ['Mon'], completedDates: ['2026-11-23'] },
            { id: 2, name: 'B', expectedDays: ['Mon'], completedDates: ['2026-11-23'] }
        ];
        const result = getDayStatus(habits, 'Mon', '2026-11-23');
        expect(result).toBe('habit-completed-circle');
    });

    it('if the habit is for a wrong date, it should still show as no-habit', () => {
        const habits = [
            { id: 1, name: 'A', expectedDays: ['Tue'], completedDates: ['2026-11-23'] },
            { id: 2, name: 'B', expectedDays: ['Tue'], completedDates: ['2026-11-23'] }
        ];
        const result = getDayStatus(habits, 'Mon', '2026-11-23');
        expect(result).toBe('habit-no-habit-circle');
    });

    it('if the habit is for a last weeks, it should still show as empty', () => {
        const habits = [
            { id: 1, name: 'A', expectedDays: ['Mon'], completedDates: ['2026-11-23'] },
            { id: 2, name: 'B', expectedDays: ['Mon'], completedDates: ['2026-11-23'] }
        ];
        const result = getDayStatus(habits, 'Mon', '2026-11-30');
        expect(result).toBe('habit-empty-circle');
    });
});



