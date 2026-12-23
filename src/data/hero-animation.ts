/**
 * The hero animation, editable by hand.
 *
 * Each frame is a text grid - one character per pixel, spaces transparent.
 * The palette maps each character to a pixel color (games mode, drawn on a
 * canvas) and a display character (AI mode, rendered as ASCII in square
 * character cells - 1 char = 1 pixel). Blank leading lines in a frame are
 * meaningful - they keep frames vertically aligned.
 * Edit or add frames below; repeat a frame in the list to hold it longer.
 *
 * Current art: hands-up.png, 8 frames of 16x16.
 */

export const fps = 6;

export const palette: Record<string, { color: string; ch: string }> = {
  "#": { color: "#ffffff", ch: "#" },
  "*": { color: "#ffffff", ch: "*" },
  "\\": { color: "#ffffff", ch: "\\" },
  "/": { color: "#ffffff", ch: "/" },
  "‾": { color: "#ffffff", ch: "‾" },
  "_": { color: "#ffffff", ch: "_" },
  ",": { color: "#ffffff", ch: "," },
  "'": { color: "#ffffff", ch: "'" },
  "—": { color: "#ffffff", ch: "—" },
  "\"": { color: "#ffffff", ch: "\"" },
};

/** Playback order - repeat entries to hold a pose. */
export const frames = [
String.raw`

  #
  #   #####
  # ###   ##  #
  # #      ## #
  # # *     # #
  # #     * ###
   ## \ /   ##
   ##  —    ##
    ##      #
     ########
     #    ##
     #    #
     #    #
     #    #
     #    #
`,
String.raw`



      #####
 #  ###   ##
 #  #      ##
 #  # *     # #
 #  #     * # #
  # # \ /   # #
  # #  —    # #
   ###      # #
    ##########
     #    ##
     #    #
     #    #
     #    #
`,
String.raw`




      #####
    ###   ##
    #      ##
    # *     #
 #  #     * #
 #  # \ /   #  #
 #  #  —    #  #
 #  ##      #  #
  #  ######## #
   ###    ####
     #    #
     #    #
`,
String.raw`



      ####
     #   ##  #
    # *    # #
 #  # "  * # #
 #  #    " # #
  # #      ##
   ## \_ / #
     #  — #
     ######
     #    #
     #    #
     #    #
     #    #
`,
String.raw`

             #
     #####   #
 #  ##   ### #
 # ##      # #
 # #     * # #
 ### *     # #
  ##   \ / ##
  ##    —  ##
   #      ##
   ########
    ##    #
     #    #
     #    #
     #    #
     #    #
`,
String.raw`



     #####
    ##   ###  #
   ##      #  #
 # #     * #  #
 # # *     #  #
 # #   \ / # #
 # #    —  # #
 # #      ###
  ##########
    ##    #
     #    #
     #    #
     #    #
`,
String.raw`




     #####
    ##   ###
   ##      #
   #     * #
   # *     #  #
#  #   \ / #  #
#  #    —  #  #
#  #      ##  #
 # ########  #
  ####    ###
     #    #
     #    #
`,
String.raw`



      ####
  #  ##   #
  # #    * #
  # # *  " #  #
  # # "    #  #
   ##      # #
    # \ _/ ##
     # —  #
     ######
     #    #
     #    #
     #    #
     #    #
`,
];

/** Frames as equal-sized grids: edge newlines dropped, interior/leading blank
    rows kept (they align frames), everything padded to cols x rows. */
const trimmed = frames.map((f) => {
  const lines = f.split("\n");
  if (lines[0] === "") lines.shift();
  while (lines.length && lines[lines.length - 1]!.trim() === "") lines.pop();
  return lines;
});
export const rows = Math.max(...trimmed.map((g) => g.length));
export const cols = Math.max(...trimmed.flat().map((l) => l.length));
export const grids = trimmed.map((g) =>
  Array.from({ length: rows }, (_, y) => (g[y] ?? "").padEnd(cols)),
);

export const toAscii = (lines: string[]) =>
  lines.map((l) => [...l].map((ch) => palette[ch]?.ch ?? ch).join("")).join("\n");
