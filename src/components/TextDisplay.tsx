import { useCallback, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { FIRST_LINE, pickHack } from '../hacks';
import { CODE_FONT_SIZE, colors } from '../theme';

export interface TextDisplayProps {
  /** Source of randomness; override in tests. */
  random?: () => number;
}

export function TextDisplay({ random }: TextDisplayProps) {
  const [textData, setTextData] = useState(FIRST_LINE);

  const appendText = useCallback(() => {
    const hack = pickHack(random);
    setTextData((prev) => `${hack}\n${prev}`);
  }, [random]);

  const clearText = useCallback(() => setTextData(FIRST_LINE), []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Button onPress={clearText} title="Clear" color={colors.red} />
      <Button onPress={appendText} title="Tap and hack!" color={colors.violet} />
      <Text testID="code-output" style={styles.code}>
        {textData}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  code: {
    color: colors.code,
    fontSize: CODE_FONT_SIZE,
  },
});
