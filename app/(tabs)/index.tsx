import Avatar from "@/components/ui/avatar";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
    Box,
    HStack,
    Icon,
    Input,
    InputField,
    InputSlot,
    Pressable,
    Text,
    VStack,
} from "@gluestack-ui/themed";
import { BadgeCheck, Grid, Plus, Search } from "lucide-react-native";
import React from "react";
import { FlatList, Image, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const conversations = [
  {
    id: 1,
    name: "Media Box",
    message: "Zing MP3: [APP] Hãy để KAKA khai...",
    icon: "https://cdn-icons-png.flaticon.com/512/1976/1976426.png",
  },
  {
    id: 2,
    name: "Thời Tiết",
    message: "🌤 Chất lượng không khí Sài Gòn ở...",
    time: "5 giờ",
    icon: "https://cdn-icons-png.flaticon.com/512/7133/7133364.png",
  },
  {
    id: 3,
    name: "Cộng đồng Game Online",
    message: "🎮 Thư Giãn Sảng Khoái Cùng Crazy...",
    time: "T4",
    icon: "https://cdn-icons-png.flaticon.com/512/8193/8193275.png",
  },
  {
    id: 4,
    name: "ZaloPay",
    message: "💰 Bạn có voucher Hóa đơn! Giảm 50K...",
    time: "T2",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Icon_of_Zalo.svg/2048px-Icon_of_Zalo.svg.png",
  },
  {
    id: 5,
    name: "Zalo Sticker",
    message: "😆 ỦA ĐANG CHƠI DZUI TỰ NHIÊN KHỊA?...",
    time: "T2",
    icon: "https://cdn-icons-png.flaticon.com/512/3900/3900753.png",
  },
];

export default function ChatListScreen() {
  const colorScheme = useColorScheme();
  const [refreshing, setRefreshing] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState(conversations);

  React.useEffect(() => {
    // Example: simulate loading on mount
    setLoading(false);
  }, []);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    setTimeout(() => {
      // keep same data; in real app fetch here
      setLoading(false);
      setRefreshing(false);
    }, 800);
  }, []);

  return (
    <SafeAreaView className={`flex-1 ${colorScheme === "dark" ? "bg-black" : "bg-white"}`}>
      <Box className={`flex-1 ${colorScheme === "dark" ? "bg-black" : "bg-white"}`}>
        <HStack className="bg-[#00ADEF] px-4 py-3 flex-row justify-between items-center">
          <Input className="flex-1 flex-row items-center rounded-full bg-[#089fdc] px-3 py-2">
            <InputSlot>
              <Icon as={Search} className="text-white w-5 h-5 mr-2" color="#F2E4E4" />
            </InputSlot>
            <InputField
              placeholder="Tìm kiếm"
              className="text-base text-white"
              placeholderTextColor="#F2E4E4"
              accessibilityLabel="Tìm kiếm trò chuyện"
            />
          </Input>
          <HStack className="flex-row items-center ml-3">
            <Pressable accessibilityRole="button" accessibilityLabel="Mở lưới tính năng" className="px-2 py-2">
              <Icon as={Grid} className="text-white w-6 h-6" color="#F2E4E4" />
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Tạo mới" className="px-2 py-2 ml-1">
              <Icon as={Plus} className="text-white w-6 h-6" color="#F2E4E4" />
            </Pressable>
          </HStack>
        </HStack>

        <Pressable className={`flex-row items-center border-b px-4 py-3 ${colorScheme === "dark" ? "border-gray-800 bg-black active:bg-[#0b0b0b]" : "border-gray-200 bg-gray-50 active:bg-gray-100"}`}>
          <Box className="mr-4 relative">
            <Avatar
              uri="https://cdn-icons-png.flaticon.com/512/4144/4144784.png"
              size={56}
              accessibilityLabel="Cloud của tôi"
              backgroundColorClassName="bg-blue-100"
            />
            <Box className="absolute bottom-0 right-0 bg-white rounded-full p-px">
              <Icon as={BadgeCheck} className="text-yellow-500 w-5 h-5" />
            </Box>
          </Box>

          {/* Nội dung text */}
          <VStack className="flex-1">
            <HStack className="flex-row justify-between items-center">
              <Text className={`font-semibold text-base ${colorScheme === "dark" ? "text-white" : "text-black"}`}>
                Cloud của tôi
              </Text>
              <Image
                source={{ uri: "https://cdn-icons-png.flaticon.com/512/1828/1828911.png" }}
                className="w-4 h-4"
                alt="Chỉnh sửa"
              />
            </HStack>
            <Text className={`${colorScheme === "dark" ? "text-gray-400" : "text-gray-600"} text-sm`}>
              Cuộc trò chuyện này đang được ghim
            </Text>
          </VStack>
        </Pressable>

        {/* Danh sách hội thoại */}
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Pressable className={`flex-row items-center border-b px-4 py-3 ${colorScheme === "dark" ? "border-gray-900 active:bg-[#0b0b0b]" : "border-gray-100 active:bg-gray-50"}`} accessibilityRole="button" accessibilityLabel={`Mở trò chuyện ${item.name}`}>
              <Box className="mr-3">
                <Avatar uri={item.icon} size={40} />
              </Box>

              <VStack className="flex-1">
                <HStack className="flex-row justify-between items-center">
                  <Text className={`font-semibold text-base ${colorScheme === "dark" ? "text-white" : "text-black"}`} numberOfLines={1}>{item.name}</Text>
                  <Text className={`${colorScheme === "dark" ? "text-gray-400" : "text-gray-500"} text-xs ml-2`}>{item.time}</Text>
                </HStack>

                <HStack className="flex-row justify-between mt-1 items-center">
                  <Text className={`${colorScheme === "dark" ? "text-gray-400" : "text-gray-600"} text-sm flex-1`} numberOfLines={1}>
                    {item.message}
                  </Text>
                  <Box className="bg-red-500 rounded-full px-2 ml-2 justify-center items-center min-w-[18px] h-[18px]">
                    <Text className="text-white text-[10px] font-bold">N</Text>
                  </Box>
                </HStack>
              </VStack>
            </Pressable>
          )}
          ItemSeparatorComponent={() => (
            <Box className={`${colorScheme === "dark" ? "bg-gray-900" : "bg-gray-100"}`} style={{ height: 1 }} />
          )}
          ListFooterComponent={<Box className="h-6" />}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          contentContainerStyle={{ paddingBottom: 8 }}
          ListEmptyComponent={
            loading ? (
              <VStack className="px-4 py-6 space-y-3">
                {[1,2,3].map((i) => (
                  <HStack key={i} className="flex-row items-center">
                    <Box className={`${colorScheme === "dark" ? "bg-gray-800" : "bg-gray-200"}`} style={{ width: 40, height: 40, borderRadius: 20 }} />
                    <VStack className="ml-3 flex-1">
                      <Box className={`${colorScheme === "dark" ? "bg-gray-800" : "bg-gray-200"}`} style={{ height: 14, borderRadius: 4, width: "60%" }} />
                      <Box className={`${colorScheme === "dark" ? "bg-gray-900" : "bg-gray-100"}`} style={{ height: 12, borderRadius: 4, width: "80%", marginTop: 6 }} />
                    </VStack>
                  </HStack>
                ))}
              </VStack>
            ) : (
              <VStack className="px-6 py-12 items-center">
                <Text className={`${colorScheme === "dark" ? "text-gray-400" : "text-gray-500"}`}>Không có cuộc trò chuyện</Text>
              </VStack>
            )
          }
        />
      </Box>
    </SafeAreaView>
  );
}
