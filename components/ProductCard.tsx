import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Plus } from 'lucide-react-native';
import { Product } from '@/types/database';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
}

export function ProductCard({ product, onPress, onAddToCart }: ProductCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.containerPressed,
      ]}
      onPress={onPress}
    >
      <Image
        source={{ uri: product.image_urls[0] || 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg' }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.unit}>{product.unit}</Text>
        <View style={styles.footer}>
          <View>
            <Text style={styles.price}>₹{product.price}</Text>
            {product.stock_quantity > 0 ? (
              <Text style={styles.inStock}>In Stock</Text>
            ) : (
              <Text style={styles.outOfStock}>Out of Stock</Text>
            )}
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
              product.stock_quantity === 0 && styles.addButtonDisabled,
            ]}
            onPress={onAddToCart}
            disabled={product.stock_quantity === 0}
          >
            <Plus color="#FFFFFF" size={20} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 16,
  },
  containerPressed: {
    opacity: 0.9,
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: '#F7F7F7',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#333',
    marginBottom: 4,
  },
  unit: {
    fontSize: 12,
    fontFamily: 'Roboto-Regular',
    color: '#666',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontFamily: 'Roboto-Bold',
    color: '#4CAF50',
  },
  inStock: {
    fontSize: 10,
    fontFamily: 'Roboto-Regular',
    color: '#4CAF50',
  },
  outOfStock: {
    fontSize: 10,
    fontFamily: 'Roboto-Regular',
    color: '#D32F2F',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonPressed: {
    opacity: 0.8,
  },
  addButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
});
