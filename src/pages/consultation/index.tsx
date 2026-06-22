import React, { useState } from 'react';
import { View, Text, Button, Input, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { mockConversations, mockMessages } from '@/data/consultation';
import styles from './index.module.scss';

interface LocalMsg {
  id: string;
  sender: 'customer' | 'advisor';
  content: string;
  images?: string[];
  time: string;
  senderName?: string;
}

const ConsultationPage: React.FC = () => {
  const [showChat, setShowChat] = useState(false);
  const [currentConvId, setCurrentConvId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<LocalMsg[]>(
    mockMessages.map(m => ({
      id: m.id,
      sender: m.sender,
      content: m.content,
      images: m.images,
      time: formatMsgTime(m.timestamp),
      senderName: m.senderName
    }))
  );

  function formatMsgTime(iso: string): string {
    const d = new Date(iso);
    const h = d.getHours().toString().padStart(2, '0');
    const m = d.getMinutes().toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  const openConv = (id: string) => {
    setCurrentConvId(id);
    setShowChat(true);
  };

  const openNewConv = () => {
    setCurrentConvId('new');
    setShowChat(true);
    Taro.setNavigationBarTitle({ title: '新的咨询' });
  };

  const handleChooseImage = async () => {
    try {
      const res = await Taro.chooseImage({
        count: 3,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      });
      console.log('[Consultation] 选择图片成功', res.tempFilePaths.length);
    } catch (e) {
      console.error('[Consultation] 选择图片失败', e);
    }
  };

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) {
      Taro.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    const now = new Date();
    const nowStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newMsg: LocalMsg = {
      id: `msg_${Date.now()}`,
      sender: 'customer',
      content: text,
      time: nowStr
    };

    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    console.log('[Consultation] 发送消息:', text);

    setTimeout(() => {
      const replyTime = new Date();
      const replyStr = `${replyTime.getHours().toString().padStart(2, '0')}:${replyTime.getMinutes().toString().padStart(2, '0')}`;
      setMessages(prev => [...prev, {
        id: `reply_${Date.now()}`,
        sender: 'advisor',
        senderName: '李顾问',
        content: '好的，我已经收到你的问题了，请稍等我查阅一下你的疗程记录后回复你哦～',
        time: replyStr
      }]);
    }, 1500);
  };

  if (showChat) {
    return (
      <View className={classnames(styles.page, styles.pageWithList)}>
        <View className={styles.chatArea}>
          <View className={styles.chatList}>
            {messages.map(msg => (
              <View
                key={msg.id}
                className={classnames(
                  styles.msgWrap,
                  msg.sender === 'customer' ? styles.msgCustomer : styles.msgAdvisor
                )}
              >
                <View className={classnames(
                  styles.msgAvatar,
                  msg.sender === 'customer' ? styles.avatarCustomer : styles.avatarAdvisor
                )}>
                  <Text>{msg.sender === 'customer' ? '👩' : '👩‍⚕️'}</Text>
                </View>
                <View className={styles.msgContent}>
                  <Text className={styles.msgName}>
                    {msg.sender === 'customer' ? '我' : msg.senderName || '顾问'}
                  </Text>
                  <View className={classnames(
                    styles.msgBubble,
                    msg.sender === 'customer' ? styles.bubbleCustomer : styles.bubbleAdvisor
                  )}>
                    <Text>{msg.content}</Text>
                    {msg.images && msg.images.length > 0 && (
                      <View className={styles.msgImages}>
                        {msg.images.map((img, idx) => (
                          <View key={idx} className={styles.msgImgWrap}>
                            <Image
                              className={styles.msgImg}
                              src={img}
                              mode="aspectFill"
                              onError={(e) => console.error('[Consultation] 图片加载失败', e)}
                            />
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                  <Text className={styles.msgTime}>{msg.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.inputBar}>
          <View className={styles.imgBtn} onClick={handleChooseImage}>
            <Text>🖼️</Text>
          </View>
          <View className={styles.inputWrap}>
            <Input
              className={styles.input}
              placeholder="请输入你的问题..."
              value={inputValue}
              onInput={e => setInputValue(e.detail.value)}
              confirmType="send"
              onConfirm={handleSend}
            />
          </View>
          <Button className={styles.sendBtn} onClick={handleSend}>
            发送
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      <View className={styles.headerCard}>
        <View className={styles.advisorCard}>
          <View className={styles.avatar}>
            <Text>👩‍⚕️</Text>
          </View>
          <View className={styles.info}>
            <Text className={styles.name}>李顾问</Text>
            <Text className={styles.role}>悦美诊所 · 专属服务顾问</Text>
            <View className={styles.onlineBadge}>
              <View className={styles.onlineDot} />
              <Text>在线中，有问题随时问</Text>
            </View>
          </View>
          <Button className={styles.ctaBtn} onClick={openNewConv}>
            发起咨询
          </Button>
        </View>
      </View>

      <Button className={styles.newConvBtn} onClick={openNewConv}>
        <Text>✍️</Text>
        <Text>发起新的咨询</Text>
      </Button>

      <Text className={styles.sectionTitle}>💬 历史咨询</Text>

      {mockConversations.length > 0 ? (
        <View className={styles.convList}>
          {mockConversations.map(conv => (
            <View
              key={conv.id}
              className={styles.convCard}
              onClick={() => openConv(conv.id)}
            >
              <View className={styles.convAvatar}>
                <Text>👩‍⚕️</Text>
                {conv.unread > 0 && (
                  <View className={styles.unreadBadge}>
                    <Text>{conv.unread}</Text>
                  </View>
                )}
              </View>
              <View className={styles.convContent}>
                <Text className={styles.convTitle}>{conv.title}</Text>
                <Text className={styles.convLast}>{conv.lastMessage}</Text>
              </View>
              <View className={styles.convMeta}>
                <Text className={styles.convTime}>{conv.lastTime}</Text>
                <Text className={classnames(
                  styles.convStatus,
                  conv.status === 'open' ? styles.statusOpen : styles.statusClosed
                )}>
                  {conv.status === 'open' ? '进行中' : '已结束'}
                </Text>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className={styles.emptyConv}>
          <Text className={styles.emptyIcon}>💬</Text>
          <Text className={styles.emptyText}>
            {'还没有咨询记录\n有任何皮肤问题随时找顾问聊聊吧'}
          </Text>
        </View>
      )}
    </View>
  );
};

export default ConsultationPage;
