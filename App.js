import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const highlights = [
  { icon: '🚀', value: '01', label: 'ỨNG DỤNG ĐẦU TIÊN' },
  { icon: '💡', value: '∞', label: 'Ý TƯỞNG MỚI' },
  { icon: '✨', value: '100%', label: 'SẴN SÀNG KHÁM PHÁ' },
];

export default function App() {
  const [started, setStarted] = useState(false);
  const entrance = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const entranceAnimation = Animated.timing(entrance, {
      toValue: 1,
      duration: 750,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    const floatAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    entranceAnimation.start();
    floatAnimation.start();

    return () => {
      entranceAnimation.stop();
      floatAnimation.stop();
    };
  }, [entrance, float]);

  const contentStyle = {
    opacity: entrance,
    transform: [
      {
        translateY: entrance.interpolate({
          inputRange: [0, 1],
          outputRange: [28, 0],
        }),
      },
    ],
  };
  const orbStyle = {
    transform: [
      {
        translateY: float.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -12],
        }),
      },
    ],
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View pointerEvents="none" style={styles.backgroundOrbTop} />
      <View pointerEvents="none" style={styles.backgroundOrbBottom} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.content, contentStyle]}>
          <View style={styles.header}>
            <View style={styles.brand}>
              <View style={styles.brandIcon}>
                <Text style={styles.brandIconText}>✦</Text>
              </View>
              <View>
                <Text style={styles.brandName}>HELLO STUDIO</Text>
                <Text style={styles.brandCaption}>YOUR CREATIVE SPACE</Text>
              </View>
            </View>
            <View style={styles.onlineBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>ONLINE</Text>
            </View>
          </View>

          <View style={styles.hero}>
            <Animated.View style={[styles.heroOrb, orbStyle]}>
              <View style={styles.heroOrbInner}>
                <Text style={styles.wave}>👋</Text>
              </View>
              <View style={styles.sparkleOne}>
                <Text style={styles.sparkleText}>✦</Text>
              </View>
              <View style={styles.sparkleTwo}>
                <Text style={styles.sparkleText}>✧</Text>
              </View>
            </Animated.View>

            <View style={styles.welcomePill}>
              <Text style={styles.welcomePillText}>✨  MỘT KHỞI ĐẦU MỚI</Text>
            </View>
            <Text style={styles.title}>
              Hello,{'\n'}
              <Text style={styles.titleAccent}>World!</Text>
            </Text>
            <Text style={styles.subtitle}>
              Chào mừng bạn đến với hành trình sáng tạo đầu tiên.
              {'\n'}Mọi điều tuyệt vời đều bắt đầu từ đây.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoCardHeader}>
              <View style={styles.infoIcon}>
                <Text style={styles.infoIconText}>🌱</Text>
              </View>
              <View style={styles.infoHeading}>
                <Text style={styles.infoTitle}>Mọi thứ bắt đầu thật đơn giản</Text>
                <Text style={styles.infoSubtitle}>HÔM NAY LÀ NGÀY ĐẦU TIÊN</Text>
              </View>
              <Text style={styles.infoArrow}>↗</Text>
            </View>
            <View style={styles.divider} />
            <Text style={styles.infoDescription}>
              Bạn vừa tạo nên ứng dụng đầu tiên của mình. Hãy tò mò, thử nghiệm
              và biến những ý tưởng nhỏ thành điều đặc biệt nhé!
            </Text>
          </View>

          <View style={styles.highlights}>
            {highlights.map((item) => (
              <View key={item.label} style={styles.highlightCard}>
                <Text style={styles.highlightIcon}>{item.icon}</Text>
                <Text style={styles.highlightValue}>{item.value}</Text>
                <Text style={styles.highlightLabel}>{item.label}</Text>
              </View>
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => setStarted((value) => !value)}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>
              {started ? 'Bạn đã sẵn sàng rồi!  ✓' : 'Bắt đầu khám phá'}
            </Text>
            {!started && <Text style={styles.buttonArrow}>→</Text>}
          </Pressable>

          <Text style={styles.footer}>MADE WITH ✦ AND A LITTLE CURIOSITY</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#100E27',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 28,
    overflow: 'hidden',
  },
  content: {
    width: '100%',
    maxWidth: 520,
  },
  backgroundOrbTop: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    top: -150,
    right: -100,
    backgroundColor: '#33265E',
    opacity: 0.55,
  },
  backgroundOrbBottom: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    bottom: 40,
    left: -180,
    backgroundColor: '#25265B',
    opacity: 0.4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
    backgroundColor: '#7667E8',
  },
  brandIconText: {
    color: '#FFFFFF',
    fontSize: 23,
  },
  brandName: {
    color: '#F5F3FF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  brandCaption: {
    color: '#85829E',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.3,
    marginTop: 4,
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#34314F',
    backgroundColor: '#1A1834',
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
    backgroundColor: '#71E1B1',
  },
  onlineText: {
    color: '#B6B2CA',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 30,
  },
  heroOrb: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
    borderRadius: 55,
    backgroundColor: '#272349',
  },
  heroOrbInner: {
    width: 82,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 41,
    backgroundColor: '#7565E4',
  },
  wave: {
    fontSize: 39,
  },
  sparkleOne: {
    position: 'absolute',
    top: 9,
    right: 2,
  },
  sparkleTwo: {
    position: 'absolute',
    bottom: 5,
    left: 3,
  },
  sparkleText: {
    color: '#FFC978',
    fontSize: 19,
  },
  welcomePill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#211D3B',
  },
  welcomePillText: {
    color: '#C4BDFB',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 54,
    fontWeight: '800',
    lineHeight: 58,
    letterSpacing: -1.5,
    textAlign: 'center',
    marginTop: 16,
  },
  titleAccent: {
    color: '#A99CFF',
  },
  subtitle: {
    color: '#A7A3BB',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 13,
  },
  infoCard: {
    padding: 18,
    borderWidth: 1,
    borderColor: '#393452',
    borderRadius: 20,
    backgroundColor: '#1C1934',
    marginBottom: 14,
  },
  infoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#302A52',
    marginRight: 12,
  },
  infoIconText: {
    fontSize: 21,
  },
  infoHeading: {
    flex: 1,
  },
  infoTitle: {
    color: '#F0EEFA',
    fontSize: 13,
    fontWeight: '700',
  },
  infoSubtitle: {
    color: '#8E89A9',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 5,
  },
  infoArrow: {
    color: '#A99CFF',
    fontSize: 20,
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#35314B',
    marginVertical: 15,
  },
  infoDescription: {
    color: '#B2AEC4',
    fontSize: 12,
    lineHeight: 19,
  },
  highlights: {
    flexDirection: 'row',
    marginHorizontal: -5,
    marginBottom: 18,
  },
  highlightCard: {
    flex: 1,
    minHeight: 102,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#302C49',
    borderRadius: 16,
    backgroundColor: '#19172F',
  },
  highlightIcon: {
    fontSize: 17,
    marginBottom: 5,
  },
  highlightValue: {
    color: '#F2EFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  highlightLabel: {
    color: '#9691AC',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.4,
    textAlign: 'center',
    marginTop: 5,
  },
  button: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#7565E4',
    marginBottom: 18,
  },
  buttonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 20,
    marginLeft: 10,
  },
  footer: {
    color: '#706C86',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    textAlign: 'center',
  },
});
