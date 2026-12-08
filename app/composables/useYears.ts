const FOUNDED = new Date('2011-02-22')

function getYears(from: Date, now = new Date()) {
  const years = now.getUTCFullYear() - from.getUTCFullYear()
  const anniversary = new Date(Date.UTC(
    now.getUTCFullYear(),
    from.getUTCMonth(),
    from.getUTCDate(),
  ))

  return now < anniversary ? years - 1 : years
}

export function useYears() {
  const years = useState('years', () => getYears(FOUNDED))
  const withYears = (text: string) => text.replaceAll('{years}', String(years.value))
  const yearsSince = (date: string) => getYears(new Date(date))

  return { years, withYears, yearsSince }
}
