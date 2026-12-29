import { Pressable, StyleSheet, Text, View } from 'react-native';

function formatShortDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day}/${month} · ${hours}:${minutes}`;
}

export default function NoteCard({ note, onPress }) {
  const preview = note.content?.trim() || 'Chưa có nội dung';
  const dateLabel = formatShortDate(note.updatedAt);

  return (
    <Pressable
      onPress={() => onPress(note.id)}
      accessibilityRole="button"
      accessibilityLabel={`Mở ghi chú ${note.title}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.accentBar} />
      <View style={styles.body}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>
            {note.title}
          </Text>
          {dateLabel ? <Text style={styles.date}>{dateLabel}</Text> : null}
        </View>
        <Text style={styles.content} numberOfLines={2}>
          {preview}
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingRight: 14,
    paddingLeft: 0,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EAE4DC',
    overflow: 'hidden',
    shadowColor: '#2B2118',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardPressed: {
    backgroundColor: '#FBF4EF',
    borderColor: '#D6B6A6',
    transform: [{ scale: 0.99 }],
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: '#AA5D44',
    marginRight: 14,
  },
  body: {
    flex: 1,
    minWidth: 0,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#222724',
  },
  date: {
    fontSize: 11,
    color: '#887E74',
    fontWeight: '500',
  },
  content: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C615C',
  },
  chevron: {
    fontSize: 22,
    color: '#B8A89C',
    marginLeft: 10,
    fontWeight: '400',
  },
});
