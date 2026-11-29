export const FIRST_LINE = '<init hacker prompt>\n';

export const HACKS: readonly string[] = [
  "import HackSuite from 'FBINetworkPkg'",
  '<View>\n    { parseBankPin }\n</View>',
  '<Container>\n    <BreachTool>\n        { illegalExpression }\n    </BreachTool>\n    {activateBotnet}\n</Container>',
  'componentDidMount() {\n    this.displayAnonLogo()\n    HackSuite.disableAlarm()\n}',
  "import Heartbleed from 'BelarusNetworkPack'",
  'serializeData() {\n    buffer = 00<<bitstream\n    commit(inout buffer)\n    return buffer.clear()\n}',
  'setDelta() {\n    this.step += hackbits\n}',
];

/** Picks a random hack snippet. `random` is injectable for deterministic tests. */
export function pickHack(random: () => number = Math.random): string {
  return HACKS[Math.floor(random() * HACKS.length)] ?? HACKS[0]!;
}
