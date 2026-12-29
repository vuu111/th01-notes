import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  notes,
  searchQuery,
  onChangeSearch,
  onSelectNote,
  onCreateNote,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredNotes = normalizedQuery
    ? notes.filter(
        (note) =>
          note.title.toLowerCase().includes(normalizedQuery) ||
          note.content.toLowerCase().includes(normalizedQuery)
      )
    : notes;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>TH01 · GHI CHÚ</Text>
          <Text style={styles.heading}>Sổ tay ghi chú</Text>
          <Text style={styles.subtitle}>
            {notes.length} ghi chú hiện có
          </Text>
        </View>
        <Pressable
          onPress={onCreateNote}
          accessibilityRole="button"
          accessibilityLabel="Thêm ghi chú mới"
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
        >
          <Text style={styles.addButtonText}>+ Tạo mới</Text>
        </Pressable>
      </View>

      <View style={styles.searchWrapper}>
        <TextInput
          value={searchQuery}
          onChangeText={onChangeSearch}
          placeholder="Tìm theo tiêu đề hoặc nội dung..."
          placeholderTextColor="#9A938B"
          style={styles.searchInput}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 ? (
          <Pressable
            onPress={() => onChangeSearch('')}
            accessibilityRole="button"
            accessibilityLabel="Xóa từ khóa tìm kiếm"
            style={styles.clearBtn}
          >
            <Text style={styles.clearBtnText}>✕</Text>
          </Pressable>
        ) : null}
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <NoteCard note={item} onPress={onSelectNote} />
        )}
        contentContainerStyle={
          filteredNotes.length === 0 ? styles.emptyContainer : styles.listContent
        }
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>
              {notes.length === 0
                ? 'Chưa có ghi chú nào'
                : 'Không tìm thấy ghi chú phù hợp'}
            </Text>
            <Text style={styles.emptyDesc}>
              {notes.length === 0
                ? 'Nhấn nút "+ Tạo mới" để thêm ghi chú đầu tiên của bạn.'
                : 'Hãy thử từ khóa khác hoặc xóa bộ lọc tìm kiếm.'}
            </Text>
            {notes.length === 0 ? (
              <Pressable onPress={onCreateNote} style={styles.emptyActionBtn}>
                <Text style={styles.emptyActionText}>Thêm ghi chú đầu tiên</Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={() => onChangeSearch('')}
                style={styles.emptyActionBtn}
              >
                <Text style={styles.emptyActionText}>Xóa tìm kiếm</Text>
              </Pressable>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
  },
  headerText: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#AA5D44',
    marginBottom: 2,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#222724',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B6A64',
    marginTop: 2,
  },
  addButton: {
    backgroundColor: '#AA5D44',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 999,
    shadowColor: '#80402F',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  addButtonPressed: {
    backgroundColor: '#8D4933',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4DDD5',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: '#222724',
  },
  clearBtn: {
    padding: 6,
  },
  clearBtnText: {
    color: '#887E74',
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 28,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 40,
  },
  emptyBox: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE4DC',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222724',
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666C66',
    textAlign: 'center',
    marginBottom: 16,
  },
  emptyActionBtn: {
    backgroundColor: '#F7EEE9',
    borderWidth: 1,
    borderColor: '#E5C6B8',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  emptyActionText: {
    color: '#80402F',
    fontSize: 13,
    fontWeight: '700',
  },
});
