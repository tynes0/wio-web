export function nextOption(options, current, direction) {
  if (!options.some((option) => !option.disabled)) return -1
  for (let step = 1; step <= options.length; step++) {
    const index = (current + direction * step + options.length * 2) % options.length
    if (!options[index].disabled) return index
  }
  return -1
}

export function findOption(options, prefix, locale = 'en') {
  const query = prefix.toLocaleLowerCase(locale)
  return options.findIndex(
    (option) => !option.disabled && option.label.toLocaleLowerCase(locale).startsWith(query),
  )
}
