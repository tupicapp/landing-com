// Each service's four-circle mark, as BrandMark in @tupicapp/web-ui-components draws it
// (Chain follows chain.tupic.com instead: two of BrandMark's Chain circles overlap). `<!--mark:moment-->` in a page
// becomes the SVG, coloured by the --card of the element around it.
const dot = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor"/>`
const ring = (cx, cy, r, width = 2, opacity = 1) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="${width}" opacity="${opacity}"/>`

const marks = {
  moment: dot(8, 8, 6) + ring(24, 8, 5) + ring(8, 24, 5) + ring(24, 24, 5),
  live: dot(16, 16, 5) + ring(16, 16, 10, 1.5, 0.5) + ring(16, 16, 14, 1, 0.25),
  insights: ring(8, 8, 5) + ring(24, 8, 5) + ring(8, 24, 5) + ring(24, 24, 5),
  chain: dot(4, 16, 4) + ring(12, 16, 3.2, 1.6) + dot(20, 16, 4) + ring(28, 16, 3.2, 1.6),
  games: dot(16, 4, 4) + dot(4, 16, 4) + dot(28, 16, 4) + dot(16, 28, 4),
  assets: dot(8, 8, 5) + dot(24, 8, 5) + dot(24, 24, 5) + ring(8, 24, 5),
  accounts: dot(16, 16, 6.3),
}

export const serviceMark = (name) => {
  if (!marks[name]) throw new Error(`No mark for the service "${name}"`)
  return `<svg class="mark" viewBox="0 0 32 32" aria-hidden="true">${marks[name]}</svg>`
}
