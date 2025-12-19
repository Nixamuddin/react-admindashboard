import React, { useState } from 'react'
import SettingSection from './SettingSection'
import { Bell } from 'lucide-react';
import TogglePage from './TogglePage';
const Notificaation = () => {
  const [notification, SetNotification] = useState({
    push: true,
    email: false,
    sms: true,
  })
  return (
    <SettingSection icon={Bell} title="Notification">
      <TogglePage label={"Push Notifications"} isOn={notification.push} onToggle={() => SetNotification({ ...notification, push: !notification.push })} />
      <TogglePage label={"Email"} isOn={notification.email} onToggle={() => SetNotification({ ...notification, email: !notification.email })} />
      <TogglePage label={"SMS"} isOn={notification.sms} onToggle={() => SetNotification({ ...notification, sms: !notification.sms })} />
    </SettingSection>
  )
}

export default Notificaation
