import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const MAX_TITLE_LENGTH = 100;
const MAX_CONTENT_LENGTH = 2000;

export default function NoteFormScreen({ initialNote, onSave, onCancel }) {
  const isEditing = Boolean(initialNote);
  const [title, setTitle] = useState(initialNote ? initialNote.title : '');
  const [content, setContent] = useState(initialNote ? initialNote.content : '');
  const [error, setError] = useState('');

  const handleSave = () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setError('Vui lòng nhập tiêu đề ghi chú (không được để trống).');
      return;
    }

    if (!trimmedContent) {
      setError('Vui lòng nhập nội dung ghi chú (không được để trống).');
      return;
    }

    setError('');
    onSave({
      title: trimmedTitle,
      content: trimmedContent,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <View style={styles.topBar}>
          <Pressable
            onPress={onCancel}
            accessibilityRole="button"
            accessibilityLabel="Hủy và quay lại"
            style={({ pressed }) => [styles.cancelBtn, pressed && styles.pressed]}
          >
            <Text style={styles.cancelBtnText}>Hủy</Text>
          </Pressable>
          <Text style={styles.headerTitle}>
            {isEditing ? 'Sửa ghi chú' : 'Ghi chú mới'}
          </Text>
          <Pressable
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel="Lưu ghi chú"
            style={({ pressed }) => [styles.saveTopBtn, pressed && styles.pressed]}
          >
            <Text style={styles.saveTopBtnText}>Lưu</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {error ? (
            <View style={styles.errorBanner}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Tiêu đề</Text>
              <Text style={styles.counter}>
                {title.length}/{MAX_TITLE_LENGTH}
              </Text>
            </View>
            <TextInput
              value={title}
              onChangeText={(value) => {
                setTitle(value);
                if (error) setError('');
              }}
              placeholder="Ví dụ: Ôn tập useState trong React Native"
              placeholderTextColor="#9A938B"
              maxLength={MAX_TITLE_LENGTH}
              style={styles.titleInput}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Nội dung</Text>
              <Text style={styles.counter}>
                {content.length}/{MAX_CONTENT_LENGTH}
              </Text>
            </View>
            <TextInput
              value={content}
              onChangeText={(value) => {
                setContent(value);
                if (error) setError('');
              }}
              placeholder="Nhập nội dung chi tiết cho ghi chú..."
              placeholderTextColor="#9A938B"
              maxLength={MAX_CONTENT_LENGTH}
              multiline
              textAlignVertical="top"
              style={styles.contentInput}
            />
          </View>

          <Pressable
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel="Xác nhận lưu ghi chú"
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && styles.primaryBtnPressed,
            ]}
          >
            <Text style={styles.primaryBtnText}>
              {isEditing ? 'Lưu thay đổi' : 'Thêm ghi chú'}
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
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
  },
  cancelBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4DDD5',
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4F5650',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#222724',
  },
  saveTopBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: '#AA5D44',
  },
  saveTopBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.78,
  },
  formContent: {
    paddingBottom: 32,
  },
  errorBanner: {
    backgroundColor: '#FDECEC',
    borderWidth: 1,
    borderColor: '#F2C6C6',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  errorText: {
    color: '#B42318',
    fontSize: 13,
    fontWeight: '600',
  },
  field: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2F3631',
  },
  counter: {
    fontSize: 12,
    color: '#887E74',
  },
  titleInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4DDD5',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#222724',
    fontWeight: '600',
  },
  contentInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4DDD5',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    lineHeight: 22,
    color: '#222724',
    minHeight: 190,
  },
  primaryBtn: {
    marginTop: 6,
    backgroundColor: '#AA5D44',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#80402F',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  primaryBtnPressed: {
    backgroundColor: '#8D4933',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
