import dayjs from "dayjs";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Button, ButtonText } from "@/components/ui/button";
import { Modal, Platform, View } from "react-native";

type DateModalProps = {
  visible: boolean;
  value?: Date;
  onChange: (date: Date) => void;
  onClose: () => void;
}

export function DateModal({
  visible,
  value,
  onChange,
  onClose,
}: DateModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(value || dayjs().toDate());

  const handleChange = () => {
    onChange(selectedDate);
    onClose();
  }

  if (Platform.OS === "android") {
    return (
      <DateTimePicker
        display="spinner"
        value={value || dayjs().toDate()}
        mode="date"
        is24Hour={true}
        textColor="#1D1D1D"
        onChange={(event, selectedDate) => {
          if (event.type === 'set') {
            onChange(selectedDate || dayjs().toDate());
          }
          onClose();
        }}
        onTouchCancel={onClose}
      />
    )
  }

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-background-0">
        <DateTimePicker
          display="spinner"
          value={selectedDate}
          mode="date"
          is24Hour={true}
          onChange={(_e, selectedDate) => {
            setSelectedDate(selectedDate || dayjs().toDate());
          }}
        />
        <View className="w-full flex-row items-center p-6 gap-4">
          <View className="flex-1">
            <Button variant="outline" onPress={onClose}>
              <ButtonText>Fechar</ButtonText>
            </Button>
          </View>
          <View className="flex-1">
            <Button onPress={handleChange}>
              <ButtonText>Salvar</ButtonText>
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  )
}