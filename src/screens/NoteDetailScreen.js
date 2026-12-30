import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

function formatFullDate(isoString) {
  if (!isoString) return 'Không rõ thời gian';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Không rõ thời gian';
  return date.toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {
  if (!note) {
    return (
      <View style={styles.missingContainer}>
        <Text style={styles.missingTitle}>Không tìm thấy ghi chú</Text>
        <Text style={styles.missingDesc}>
          Ghi chú có thể đã bị xóa hoặc không còn tồn tại.
        </Text>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>‹ Quay lại danh sách</Text>
        </Pressable>
      </View>
    );
  }

  const confirmDelete = () => {
    const message = `Bạn có chắc muốn xóa ghi chú "${note.title}"?`;
    if (Platform.OS === 'web') {
      if (globalThis.confirm?.(message)) {
        onDelete(note.id);
      }
      return;
    }

    Alert.alert('Xóa ghi chú', message, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => onDelete(note.id),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Quay lại danh sách ghi chú"
          style={({ pressed }) => [styles.navBtn, pressed && styles.pressed]}
        >
          <Text style={styles.navBtnText}>‹ Danh sách</Text>
        </Pressable>

        <View style={styles.actionGroup}>
          <Pressable
            onPress={() => onEdit(note.id)}
            accessibilityRole="button"
            accessibilityLabel="Sửa ghi chú"
            style={({ pressed }) => [styles.editBtn, pressed && styles.pressed]}
          >
            <Text style={styles.editBtnText}>Sửa</Text>
          </Pressable>
          <Pressable
            onPress={confirmDelete}
            accessibilityRole="button"
            accessibilityLabel="Xóa ghi chú"
            style={({ pressed }) => [styles.deleteBtn, pressed && styles.pressed]}
          >
            <Text style={styles.deleteBtnText}>Xóa</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.label}>CHI TIẾT GHI CHÚ · #{note.id}</Text>
          <Text style={styles.title}>{note.title}</Text>
          <Text style={styles.meta}>
            Cập nhật lần cuối: {formatFullDate(note.updatedAt)}
          </Text>
          <View style={styles.divider} />
          <Text style={styles.content}>{note.content}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 10,
  },
  navBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E4DDD5',
  },
  navBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3D433F',
  },
  actionGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  editBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F7EEE9',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5C6B8',
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#80402F',
  },
  deleteBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#FDECEC',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#F2C6C6',
  },
  deleteBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#B42318',
  },
  pressed: {
    opacity: 0.75,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EAE4DC',
    shadowColor: '#2B2118',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    color: '#AA5D44',
    marginBottom: 8,
  },
  title: {
    fontSize: 23,
    lineHeight: 30,
    fontWeight: '800',
    color: '#222724',
    marginBottom: 6,
  },
  meta: {
    fontSize: 12,
    color: '#7D756D',
  },
  divider: {
    height: 1,
    backgroundColor: '#EFEAE3',
    marginVertical: 16,
  },
  content: {
    fontSize: 16,
    lineHeight: 25,
    color: '#343A36',
  },
  missingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  missingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222724',
    marginBottom: 6,
  },
  missingDesc: {
    fontSize: 14,
    color: '#666C66',
    textAlign: 'center',
    marginBottom: 16,
  },
  backButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#AA5D44',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
