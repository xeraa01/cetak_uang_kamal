import { Pressable, StyleSheet, Text, View } from 'react-native';

type TransactionType = 'expense' | 'income';

type Category = {
  name: string;
  icon: string;
  color: string;
};

const categories: Record<TransactionType, Category[]> = {
  expense: [
    { name: 'Makan', icon: '🍜', color: '#ffdd99' },
    { name: 'Transport', icon: '🚲', color: '#67e2eb' },
    { name: 'Belanja', icon: '🛍️', color: '#fab8ff' },
    { name: 'Tagihan', icon: '🧾', color: '#d8d5ff' },
    { name: 'Hiburan', icon: '🎬', color: '#fab8ff' },
    { name: 'Lainnya', icon: '•••', color: '#f7f6f2' },
  ],
  income: [
    { name: 'Gaji', icon: '💼', color: '#cdface' },
    { name: 'Freelance', icon: '🧑‍💻', color: '#cdface' },
    { name: 'Bonus', icon: '🎁', color: '#d0ff64' },
    { name: 'Lainnya', icon: '•••', color: '#f7f6f2' },
  ],
};

type CategoryPickerProps = {
  type: TransactionType;
  value: string;
  onChange: (category: string) => void;
};

export default function CategoryPicker({
  type,
  value,
  onChange,
}: CategoryPickerProps) {
  return (
    <View style={styles.grid}>
      {categories[type].map((category) => {
        const selected = value === category.name;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={category.name}
            onPress={() => onChange(category.name)}
            style={[styles.option, selected && styles.optionSelected]}
          >
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: category.color },
                selected && styles.iconCircleSelected,
              ]}
            >
              <Text style={styles.icon}>{category.icon}</Text>
            </View>
            <Text
              style={[styles.label, selected && styles.labelSelected]}
              numberOfLines={1}
            >
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    width: '31%',
    minHeight: 82,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 4,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#046645',
    backgroundColor: '#faf9f7',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleSelected: {
    borderWidth: 1,
    borderColor: '#001f1f',
  },
  icon: {
    color: '#001f1f',
    fontSize: 20,
  },
  label: {
    color: '#455252',
    fontSize: 12,
    fontWeight: '500',
  },
  labelSelected: {
    color: '#046645',
    fontWeight: '700',
  },
});
