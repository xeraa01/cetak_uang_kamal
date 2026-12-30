import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const formatter = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 0,
});
export const MAX_RUPIAH_AMOUNT = 999_999_999_999;

export function formatRupiah(amount: number) {
  return formatter.format(amount);
}

export function parseRupiah(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits ? Number(digits) : 0;
}

type RupiahInputProps = {
  value: number;
  onChange: (value: number) => void;
  onBlur?: () => void;
};

export default function RupiahInput({
  value,
  onChange,
  onBlur,
}: RupiahInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.field, focused && styles.fieldFocused]}>
      <Text style={styles.prefix}>Rp</Text>
      <TextInput
        accessibilityLabel="Nominal dalam Rupiah"
        keyboardType="number-pad"
        maxLength={17}
        onBlur={() => {
          setFocused(false);
          onBlur?.();
        }}
        onChangeText={(text) => onChange(parseRupiah(text))}
        onFocus={() => setFocused(true)}
        placeholder="0"
        placeholderTextColor="#6a7878"
        returnKeyType="done"
        style={styles.input}
        value={value ? formatRupiah(value) : ''}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#c4cccc',
  },
  fieldFocused: {
    borderBottomColor: '#046645',
  },
  prefix: {
    color: '#001f1f',
    fontSize: 24,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    color: '#001f1f',
    fontSize: 27,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
});
