// Current color palette: gray
export const pieChartLightColor: string = "#e4e4e7"; // (color)-200
export const pieChartDarkColor: string = "#3f3f46"; // (color)-700
export const vacantColor: string = "#000000"; // Seats nobody holds
export const vacantStripeColor: string = "#a1a1aa"; // (color)-400
export const vacantFaintStripeColor: string = "#27272a"; // (color)-800

// Large areas of bright stripes hurt the eyes, so the stripes fade between
// these shares of vacant seats
const fadeStart = 0.05;
const fadeEnd = 0.2;

export function getVacantStripeColor(vacant: number, total: number) {
  const share = total > 0 ? vacant / total : 0;
  const fade = Math.min(
    Math.max((share - fadeStart) / (fadeEnd - fadeStart), 0),
    1,
  );
  // Mixes the red, green and blue values of both colours
  const channels = [1, 3, 5].map((index) => {
    const [bright, faint] = [vacantStripeColor, vacantFaintStripeColor].map(
      (colour) => parseInt(colour.slice(index, index + 2), 16),
    );
    return Math.round(bright + (faint - bright) * fade)
      .toString(16)
      .padStart(2, "0");
  });
  return `#${channels.join("")}`;
}

// Soft edges between the colours, since browsers draw hard ones jagged
export function getVacantStripes(stripeColor: string = vacantStripeColor) {
  return `repeating-linear-gradient(135deg, ${vacantColor} 0 2.75px, ${stripeColor} 3.5px 4.25px, ${vacantColor} 5px)`;
}
export const neutralColor: string = "#71717a"; // (color)-500
