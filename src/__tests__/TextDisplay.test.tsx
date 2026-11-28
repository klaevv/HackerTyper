import { fireEvent, render, screen } from '@testing-library/react-native';

import { TextDisplay } from '../components/TextDisplay';
import { FIRST_LINE, HACKS } from '../hacks';

const output = () => screen.getByTestId('code-output');

describe('<TextDisplay />', () => {
  it('starts with the hacker prompt', async () => {
    await render(<TextDisplay />);
    expect(output()).toHaveTextContent(FIRST_LINE.trim());
  });

  it('prepends a hack on tap and clears on Clear', async () => {
    await render(<TextDisplay random={() => 0} />);

    await fireEvent.press(screen.getByText('Tap and hack!'));
    expect(output().props.children).toBe(`${HACKS[0]}\n${FIRST_LINE}`);

    await fireEvent.press(screen.getByText('Clear'));
    expect(output().props.children).toBe(FIRST_LINE);
  });
});
