export const matchesTopics = (text: string, topics: string[]) => {
  const normalizedText = ` ${normalize(text)} `
  return topics.some((topic) => {
    const normalizedTopic = normalize(topic)
    return (
      normalizedTopic.length > 0 &&
      normalizedText.includes(` ${normalizedTopic} `)
    )
  })
}

const normalize = (value: string) =>
  value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
