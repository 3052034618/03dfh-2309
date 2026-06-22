import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import classnames from 'classnames';
import type { CareProduct } from '@/types';
import styles from './index.module.scss';

interface Props {
  product: CareProduct;
  compact?: boolean;
}

const ProductCard: React.FC<Props> = ({ product, compact = false }) => {
  if (compact) {
    return (
      <View className={classnames(styles.card, styles.cardCompact)}>
        <View className={classnames(styles.imgWrap, styles.imgCompact)}>
          <Image
            className={styles.img}
            src={product.image}
            mode="aspectFill"
            onError={(e) => console.error('[ProductCard] 图片加载失败', e)}
          />
        </View>
        <View className={styles.content}>
          <Text className={classnames(styles.title, styles.titleCompact)}>{product.name}</Text>
          <View className={styles.priceRow}>
            <Text className={classnames(styles.price, styles.priceCompact)}>¥{product.price}</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.card}>
      <View className={styles.imgWrap}>
        <Image
          className={styles.img}
          src={product.image}
          mode="aspectFill"
          onError={(e) => console.error('[ProductCard] 图片加载失败', e)}
        />
      </View>

      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.title}>{product.name}</Text>
          {product.recommended && <Text className={styles.badge}>推荐</Text>}
        </View>

        <Text className={styles.brand}>{product.brand}</Text>

        <Text className={styles.desc}>{product.description}</Text>

        <View className={styles.priceRow}>
          <Text className={styles.price}>¥{product.price}</Text>
          {product.originalPrice && (
            <Text className={styles.originalPrice}>¥{product.originalPrice}</Text>
          )}
        </View>

        <View className={styles.tags}>
          {product.tags.slice(0, 3).map(tag => (
            <Text key={tag} className={styles.tag}>{tag}</Text>
          ))}
        </View>

        {product.doctorNote && (
          <View className={styles.doctorNote}>
            <Text className={styles.noteTitle}>💡 医师建议</Text>
            <Text className={styles.noteText}>{product.doctorNote}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default ProductCard;
