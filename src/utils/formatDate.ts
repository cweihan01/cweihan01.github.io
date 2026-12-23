/** Format an ISO date string like "April 27, 2025". */
export function formatDate(dateString: string): string {
    return new Intl.DateTimeFormat('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(dateString));
}
