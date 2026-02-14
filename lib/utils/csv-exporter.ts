
/**
 * Converts an array of objects to CSV format and triggers a file download.
 * @param data Array of objects to export
 * @param filename Name of the file (without extension)
 */
export function exportToCSV(data: any[], filename: string) {
    if (!data || !data.length) {
        console.warn('Export: No data to export')
        return
    }

    // Extract headers from the first object
    const headers = Object.keys(data[0])

    // Create CSV content
    const csvContent = [
        headers.join(','), // Header row
        ...data.map(row =>
            headers.map(header => {
                const value = row[header]
                // Handle strings that might contain commas or newlines
                if (typeof value === 'string') {
                    return `"${value.replace(/"/g, '""')}"`
                }
                // Handle dates
                if (value instanceof Date) {
                    return value.toISOString()
                }
                return value
            }).join(',')
        )
    ].join('\n')

    // Create a Blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)

    link.setAttribute('href', url)
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
}
