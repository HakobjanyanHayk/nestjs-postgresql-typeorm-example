import { ResponseCodeEnum } from './response-codes.enum';

export const ResponseCodeMessages: Record<ResponseCodeEnum, string> = {
  //System error
  [ResponseCodeEnum.INTERNAL_SERVER_ERROR]: 'Внутренняя ошибка сервера',
  [ResponseCodeEnum.NOT_FOUND]: 'Ресурс не найден',
  [ResponseCodeEnum.UNAUTHORIZED]: 'Необходима авторизация',
  [ResponseCodeEnum.VALIDATION_FAILED]: 'Ошибка валидации',
  [ResponseCodeEnum.CONFLICT]: 'Конфликт данных',
  [ResponseCodeEnum.FORBIDDEN]: 'Нет доступа',
  [ResponseCodeEnum.BAD_REQUEST]: 'Неверный запрос',
  [ResponseCodeEnum.ROOM_STATUS_UPDATE_FAILED]:
    'Не удалось обновить статус номера для задачи {{taskId}}',
  [ResponseCodeEnum.ROOM_STATUS_DELETION_FAILED]: 'Не удалось удалить номер: {{message}}',
  [ResponseCodeEnum.QR_CODE_GENERATION_FAILED]:
    'Не удалось сгенерировать QR-код для номера, создание комнаты отменено',

  //System error with context
  [ResponseCodeEnum.INTERNAL_SERVER_ERROR_WITH_CONTEXT]: 'Внутренняя ошибка сервера: {{message}}',
  [ResponseCodeEnum.NOT_FOUND_WITH_CONTEXT]: 'Ресурс не найден: {{message}}',
  [ResponseCodeEnum.CONFLICT_WITH_CONTEXT]: 'Конфликт данных: {{message}}',
  [ResponseCodeEnum.VALIDATION_FAILED_WITH_CONTEXT]: 'Ошибка валидации: {{message}}',

  //Client error
  [ResponseCodeEnum.EMAIL_CONFIRMATION_CODE_INVALID]: 'Неверный код подтверждения email',
  [ResponseCodeEnum.USER_WITH_EMAIL_ALREADY_EXISTS]:
    'Пользователь с таким {{email}} уже существует',
  [ResponseCodeEnum.USER_WITH_PHONE_NUMBER_EXISTS]:
    'Пользователь с номером {{phoneNumber}} уже существует',
  [ResponseCodeEnum.INVALID_OLD_PASSWORD]: 'Старый пароль указан неверно',
  [ResponseCodeEnum.INVALID_PASSWORD]: 'Пароль не соответствует требованиям',
  [ResponseCodeEnum.RATE_MINIMUM_STAY_REQUIRED]:
    'Для выбранного тарифа требуется минимум {{minNights}} ночей',
  [ResponseCodeEnum.ANALYTICS_ERROR]: 'Просмотр аналитики недоступен: {{message}}',

  //Hotel error
  [ResponseCodeEnum.HOTEL_MEMBER_EXISTS]: 'Такой участник отеля уже существует',
  [ResponseCodeEnum.HOTEL_FROMNI_EXISTS]: 'Отель с id {{hotelId}} уже связан с Fromni',
  [ResponseCodeEnum.ADMIN_WITH_EMAIL_ALREADY_EXISTS]:
    'Администратор с таким {{email}} уже существует',
  [ResponseCodeEnum.HOTEL_SERVICE_EXISTS]: 'Сервис отеля с названием {{name}} уже существует',
  [ResponseCodeEnum.ROOM_CATEGORY_EXISTS]: 'Категория номера с названием {{name}} уже существует',
  [ResponseCodeEnum.HOTEL_ADDITIONAL_LOCATION_WITH_NAME_ALREADY_EXISTS]:
    'Дополнительная локация с названием {{name}} уже существует',
  [ResponseCodeEnum.PHONE_NUMBER_NOT_FOUND]: 'У администратора отеля не указан номер телефона',
  [ResponseCodeEnum.HOTEL_TIMEZONE_INVALID]: 'Для отеля не задан часовой пояс или он неправильный',
  [ResponseCodeEnum.INTERNAL_KANBAN_ORDER_UNDEFINED]:
    'kanbanOrder имеет некорректное значение (undefined)',
  [ResponseCodeEnum.NOT_ACTIVE]: 'Аккаунт не активен',
  [ResponseCodeEnum.OTA_CONNECTION_NOT_SET]:
    'Подключение к OTA (Ostrovok) не настроено для данного отеля',
  [ResponseCodeEnum.AUTHORIZATION_FAILED]: 'Ошибка авторизации: {{message}}',

  //File error
  [ResponseCodeEnum.EMAIL_HAS_ALREADY_BEEN_SENT]:
    'Письмо на email {{email}} уже было отправлено ранее',
  [ResponseCodeEnum.FILE_REFS_INVALID]: 'Файлы {{ids}} не найдены',

  // Database error
  [ResponseCodeEnum.INVALID_UUID]: 'Некорректный формат UUID',
  [ResponseCodeEnum.NOT_NULL_VIOLATION]: 'Отсутствует обязательное поле',
  [ResponseCodeEnum.FOREIGN_KEY_VIOLATION]: 'Связанный объект не найден или удалён',
  [ResponseCodeEnum.FOREIGN_KEY_VIOLATION_BLOCKED]: 'Невозможно удалить запись: {{message}}',

  //Shifts&Task Error
  [ResponseCodeEnum.HOTEL_CHECKLIST_SHIFT_WITH_HOTEL_AND_ADMIN_TYPE_EXISTS]:
    'Чек-лист смены для данного отеля и типа пользователя уже существует',
  [ResponseCodeEnum.OPENING_AND_CLOSING_SHIFTS_REQUIRED]:
    'Для чек-листа должны быть указаны обе смены: открытие и закрытие',
  [ResponseCodeEnum.CHECKLIST_ITEM_REQUIRED]:
    'неправильное закрытие задачи, добавьте недостающие пункты',
  [ResponseCodeEnum.PREVIOUS_SHIFT_TYPE_NOT_FOUND]: 'Не найден предыдущий тип смены для чек-листа',
  [ResponseCodeEnum.ADMIN_ALREADY_HAS_SHIFTS_IN_INTERVAL]:
    'У администратора уже есть смены в это время',
  [ResponseCodeEnum.CHECKLIST_ALREADY_ASSIGNED]:
    'Чек-лист уже привязан к задаче {{taskId}} и не может быть изменён',

  //Reservation Error
  [ResponseCodeEnum.RESERVATION_CONFLICT]: 'Конфликт бронирования: {{message}}',
  [ResponseCodeEnum.RATE_CONFLICT]: 'Конфликт тарифа: {{message}}',

  //Guard Error
  [ResponseCodeEnum.ACCESS_DENIED]: 'Доступ запрещён: {{message}}',
  [ResponseCodeEnum.HEADER_ERROR]: 'Отсутствует или неправильно записан заголовок',
  [ResponseCodeEnum.HEADER_ERROR_WITH_CONTEXT]:
    'Отсутствует или неправильно записан заголовок: {{headerName}}',
  [ResponseCodeEnum.ROOM_UNDEFINED]:
    'Для доступа к боту нужен забронированный номер. Обратитесь к администрации',

  //Bot Error
  [ResponseCodeEnum.TASK_NOT_AVAILABLE]:
    'Задача недоступна: она уже выполняется другим пользователем',

  //OTA Error
  [ResponseCodeEnum.OTA_CONFLICT]: 'Конфликт подключения с OTA: {{message}}',
};
