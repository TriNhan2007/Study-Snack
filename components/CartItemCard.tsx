import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Edit3, Trash2, Plus, Minus, Check, X } from 'lucide-react-native';
import { CartItem } from '@/types/shopping';
import { useShopping } from '@/hooks/shopping-store';

interface CartItemCardProps {
  item: CartItem;
}

export default function CartItemCard({ item }: CartItemCardProps) {
  const { updateCartItem, removeFromCart } = useShopping();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editBuyerName, setEditBuyerName] = useState<string>(item.buyerName);
  const [editBuyerType, setEditBuyerType] = useState<'student' | 'teacher'>(item.buyerType);
  const [editNotes, setEditNotes] = useState<string>(item.notes || '');
  const [editQuantity, setEditQuantity] = useState<number>(item.quantity);

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('vi-VN')}đ`;
  };

  const handleSaveEdit = () => {
    if (!editBuyerName.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên người mua');
      return;
    }

    if (editQuantity < 1) {
      Alert.alert('Thông báo', 'Số lượng phải lớn hơn 0');
      return;
    }

    updateCartItem(item.id, {
      buyerName: editBuyerName.trim(),
      buyerType: editBuyerType,
      notes: editNotes.trim() || undefined,
      quantity: editQuantity,
    });

    setIsEditing(false);
    Alert.alert('Thành công', 'Đã cập nhật thông tin');
  };

  const handleCancelEdit = () => {
    setEditBuyerName(item.buyerName);
    setEditBuyerType(item.buyerType);
    setEditNotes(item.notes || '');
    setEditQuantity(item.quantity);
    setIsEditing(false);
  };

  const handleDelete = () => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa ${item.name}?`,
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: () => removeFromCart(item.id) }
      ]
    );
  };

  const updateQuantity = (delta: number) => {
    const newQuantity = Math.max(1, editQuantity + delta);
    setEditQuantity(newQuantity);
  };

  if (isEditing) {
    return (
      <View style={styles.card}>
        <LinearGradient
          colors={['#FFFFFF', '#F8F9FA']}
          style={styles.gradient}
        >
          <View style={styles.editHeader}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.editInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.price}>{formatPrice(item.price)}</Text>
            </View>
          </View>

          <View style={styles.editSection}>
            <Text style={styles.inputLabel}>Tên người mua:</Text>
            <TextInput
              style={styles.textInput}
              value={editBuyerName}
              onChangeText={setEditBuyerName}
              placeholder="Nhập tên..."
              placeholderTextColor="#9CA3AF"
            />

            <Text style={styles.inputLabel}>Loại:</Text>
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[styles.typeButton, editBuyerType === 'student' && styles.typeButtonActive]}
                onPress={() => setEditBuyerType('student')}
              >
                <Text style={[styles.typeButtonText, editBuyerType === 'student' && styles.typeButtonTextActive]}>
                  Học sinh
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.typeButton, editBuyerType === 'teacher' && styles.typeButtonActive]}
                onPress={() => setEditBuyerType('teacher')}
              >
                <Text style={[styles.typeButtonText, editBuyerType === 'teacher' && styles.typeButtonTextActive]}>
                  Giáo viên
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Số lượng:</Text>
            <View style={styles.quantitySelector}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(-1)}
              >
                <Minus size={20} color="#FF6B35" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{editQuantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(1)}
              >
                <Plus size={20} color="#FF6B35" />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Ghi chú:</Text>
            <TextInput
              style={[styles.textInput, styles.notesInput]}
              value={editNotes}
              onChangeText={setEditNotes}
              placeholder="Ví dụ: không cay, thêm rau..."
              placeholderTextColor="#9CA3AF"
              multiline
            />
          </View>

          <View style={styles.editActions}>
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancelEdit}>
              <X size={20} color="#6B7280" />
              <Text style={styles.cancelButtonText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveEdit}>
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.saveButtonGradient}
              >
                <Check size={20} color="#FFFFFF" />
                <Text style={styles.saveButtonText}>Lưu</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <LinearGradient
        colors={['#FFFFFF', '#F8F9FA']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <View style={styles.itemInfo}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.details}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.buyerInfo}>
                {item.buyerName} ({item.buyerType === 'student' ? 'Học sinh' : 'Giáo viên'})
              </Text>
              {item.notes && <Text style={styles.notes}>Ghi chú: {item.notes}</Text>}
              <View style={styles.priceRow}>
                <Text style={styles.quantity}>Số lượng: {item.quantity}</Text>
                <Text style={styles.totalPrice}>
                  {formatPrice(item.price * item.quantity)}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
              <Edit3 size={18} color="#FF6B35" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
              <Trash2 size={18} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gradient: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  emoji: {
    fontSize: 24,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  buyerInfo: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  notes: {
    fontSize: 12,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 14,
    color: '#6B7280',
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#FEF3F2',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
  },
  editHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  editInfo: {
    flex: 1,
    marginLeft: 12,
  },
  price: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  editSection: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
    marginTop: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  notesInput: {
    height: 60,
    textAlignVertical: 'top',
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  typeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  typeButtonTextActive: {
    color: '#FFFFFF',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEF3F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    minWidth: 40,
    textAlign: 'center',
  },
  editActions: {
    flexDirection: 'row',
    gap: 8,
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    gap: 6,
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  saveButton: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  saveButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 6,
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});