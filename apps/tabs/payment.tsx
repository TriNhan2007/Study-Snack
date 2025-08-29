import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CreditCard, Plus, Trash2 } from 'lucide-react-native';
import { useShopping } from '@/hooks/shopping-store';

export default function PaymentScreen() {
  const { additionalPayments, addAdditionalPayment, removeAdditionalPayment } = useShopping();
  const [buyerName, setBuyerName] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('vi-VN')}đ`;
  };

  const handleAddPayment = () => {
    if (!buyerName.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên người mua');
      return;
    }

    if (!amount.trim() || isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert('Thông báo', 'Vui lòng nhập số tiền hợp lệ');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập mô tả thanh toán');
      return;
    }

    addAdditionalPayment({
      buyerName: buyerName.trim(),
      amount: Number(amount),
      description: description.trim(),
    });

    setBuyerName('');
    setAmount('');
    setDescription('');
    Alert.alert('Thành công', 'Đã thêm thanh toán thêm');
  };

  const handleDeletePayment = (id: string, buyerName: string) => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa thanh toán của ${buyerName}?`,
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: () => removeAdditionalPayment(id) }
      ]
    );
  };

  const totalAdditionalPayments = additionalPayments.reduce((total, payment) => total + payment.amount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#8B5CF6', '#7C3AED']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <CreditCard size={32} color="#FFFFFF" />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Thanh toán thêm</Text>
            <Text style={styles.headerSubtitle}>Quản lý chi phí bổ sung</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formCard}>
          <LinearGradient
            colors={['#FFFFFF', '#F8F9FA']}
            style={styles.formGradient}
          >
            <Text style={styles.formTitle}>Thêm thanh toán mới</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Tên người mua:</Text>
              <TextInput
                style={styles.textInput}
                value={buyerName}
                onChangeText={setBuyerName}
                placeholder="Nhập tên người mua..."
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Số tiền (VNĐ):</Text>
              <TextInput
                style={styles.textInput}
                value={amount}
                onChangeText={setAmount}
                placeholder="Nhập số tiền..."
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Mô tả:</Text>
              <TextInput
                style={[styles.textInput, styles.descriptionInput]}
                value={description}
                onChangeText={setDescription}
                placeholder="Ví dụ: Tiền tip, phí giao hàng..."
                placeholderTextColor="#9CA3AF"
                multiline
              />
            </View>

            <TouchableOpacity style={styles.addButton} onPress={handleAddPayment}>
              <LinearGradient
                colors={['#8B5CF6', '#7C3AED']}
                style={styles.addButtonGradient}
              >
                <Plus size={20} color="#FFFFFF" />
                <Text style={styles.addButtonText}>Thêm thanh toán</Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {additionalPayments.length > 0 && (
          <View style={styles.paymentsSection}>
            <Text style={styles.sectionTitle}>
              Danh sách thanh toán thêm ({additionalPayments.length})
            </Text>
            
            {additionalPayments.map((payment) => (
              <View key={payment.id} style={styles.paymentCard}>
                <LinearGradient
                  colors={['#FFFFFF', '#F8F9FA']}
                  style={styles.paymentGradient}
                >
                  <View style={styles.paymentInfo}>
                    <Text style={styles.paymentName}>{payment.buyerName}</Text>
                    <Text style={styles.paymentDescription}>{payment.description}</Text>
                    <Text style={styles.paymentAmount}>{formatPrice(payment.amount)}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeletePayment(payment.id, payment.buyerName)}
                  >
                    <Trash2 size={18} color="#EF4444" />
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            ))}

            <View style={styles.totalCard}>
              <LinearGradient
                colors={['#8B5CF6', '#7C3AED']}
                style={styles.totalGradient}
              >
                <Text style={styles.totalLabel}>Tổng thanh toán thêm</Text>
                <Text style={styles.totalValue}>{formatPrice(totalAdditionalPayments)}</Text>
              </LinearGradient>
            </View>
          </View>
        )}

        {additionalPayments.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>💳</Text>
            <Text style={styles.emptyTitle}>Chưa có thanh toán thêm</Text>
            <Text style={styles.emptySubtitle}>
              Thêm các khoản chi phí bổ sung như tip, phí giao hàng...
            </Text>
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingTop: 40,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: 16,
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  content: {
    flex: 1,
  },
  formCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  formGradient: {
    padding: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  descriptionInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  addButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  paymentsSection: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  paymentCard: {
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
  paymentGradient: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  paymentDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 6,
  },
  paymentAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
  },
  totalCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  totalGradient: {
    padding: 20,
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: 1,
  },
  totalValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomPadding: {
    height: 20,
  },
});