import React, { useState, useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import ProductCard from '@/components/ProductCard';
import { useTreatment } from '@/store/TreatmentContext';
import { mockProducts, categoryConfig } from '@/data/products';
import type { CareProduct } from '@/types';
import styles from './index.module.scss';

type CategoryKey = 'all' | 'repair' | 'sunblock' | 'moisturize';

const ShopPage: React.FC = () => {
  const { treatment } = useTreatment();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');

  const doctorSelected = useMemo(() => {
    return treatment?.careRecommendations || [];
  }, [treatment]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return mockProducts.filter(p => p.recommended);
    }
    return mockProducts.filter(p => p.recommended && p.category === activeCategory);
  }, [activeCategory]);

  const handleProductClick = (product: CareProduct) => {
    console.log('[Shop] 查看产品', product.name);
    Taro.showToast({ title: '即将上线，敬请期待', icon: 'none' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.bannerCard}>
        <Text className={styles.bannerTitle}>🧴 医生为你挑选</Text>
        <Text className={styles.bannerSub}>
          所有产品均由你的主治医师根据疗程阶段推荐，安心使用不踩雷
        </Text>
        <Text className={styles.bannerIcon}>💝</Text>
      </View>

      {doctorSelected.length > 0 && (
        <View className={styles.doctorNote}>
          <View className={styles.doctorAvatar}>
            <Text>👩‍⚕️</Text>
          </View>
          <View className={styles.doctorContent}>
            <Text className={styles.doctorName}>{treatment?.doctorName || '医生'} 说：</Text>
            {doctorSelected.map(item => (
              <Text key={item.id} className={styles.doctorText}>
                ✨ <Text style={{ fontWeight: 600 }}>{item.title}：</Text>{item.content}
                {'\n'}
              </Text>
            ))}
          </View>
        </View>
      )}

      <View className={styles.categoryTabs}>
        {categoryConfig.map(cat => (
          <View
            key={cat.key}
            className={classnames(
              styles.categoryItem,
              activeCategory === cat.key && styles.categoryActive
            )}
            onClick={() => setActiveCategory(cat.key as CategoryKey)}
          >
            <Text>{cat.emoji}</Text>
            <Text>{cat.label}</Text>
          </View>
        ))}
      </View>

      <View className={styles.productGrid}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>🎯 推荐产品</Text>
          <Text className={styles.sectionCount}>共 {filteredProducts.length} 款</Text>
        </View>

        {filteredProducts.length > 0 ? (
          <View className={styles.productList}>
            {filteredProducts.map(product => (
              <View key={product.id} onClick={() => handleProductClick(product)}>
                <ProductCard product={product} />
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyTip}>
            <Text className={styles.emptyIcon}>🛒</Text>
            <Text className={styles.emptyText}>
              该分类暂无医生推荐产品
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default ShopPage;
