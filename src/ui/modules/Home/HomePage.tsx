import { useTranslation } from "react-i18next"

const HomePage = () => {
    const {t} = useTranslation()
  return (
    <div>
      {t('homeTitle')}
    </div>
  )
}

export default HomePage
