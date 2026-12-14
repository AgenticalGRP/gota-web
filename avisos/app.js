// Web app de avisos de Gota (index.html): textos, pantalla y suscripción. Va en un archivo aparte para que la política
// de seguridad de la página (CSP) pueda prohibir todo script en línea.
'use strict';

// ---- Textos: nueve idiomas, según el idioma del navegador (inglés si no es ninguno) ----
const TEXTOS = {
  es: {
    sinDatosTitulo: 'Abre esta página desde tu PC',
    sinDatosTexto: 'Faltan los datos de tu PC. Abre el enlace «Avisos de la PC» de la página de enlace de Gota en tu PC (con el mismo iPhone) y repite los pasos.',
    instalarTitulo: 'Primero, ponla en tu pantalla de inicio',
    instalarTexto: 'El iPhone solo permite avisos a las páginas que están en la pantalla de inicio.',
    dibujoTitulo: 'Compartir, Añadir a inicio, abrir desde el icono',
    instalarPaso1: 'En Safari toca Compartir (el cuadro con la flecha hacia arriba).',
    instalarPaso2: 'Toca «Añadir a pantalla de inicio» y luego «Añadir».',
    instalarPaso3: 'Cierra Safari y abre Gota desde el icono nuevo de tu pantalla de inicio. Desde ahí sigue.',
    sinSoporteTitulo: 'Este iPhone no puede recibir avisos aquí',
    sinSoporteTexto: 'Hace falta iOS 16.4 o más reciente y abrir esta página desde el icono de la pantalla de inicio.',
    activarTitulo: 'Avisos de tu PC',
    activarTexto: 'Gota te avisará aquí cuando tu PC tenga algo para ti: una descarga lista, un temporizador, una foto. Los avisos pasan cifrados por el servicio de Apple.',
    destino: 'Tu iPhone se anotará en la PC en:',
    activarBoton: 'Activar avisos',
    reenviarBoton: 'Volver a enviar a la PC',
    apagarBoton: 'Desactivar avisos',
    pidiendo: 'Pidiendo permiso…',
    suscribiendo: 'Activando…',
    enviando: 'Mandando a tu PC…',
    activos: 'Avisos activados en este iPhone.',
    denegado: 'El permiso está denegado. Actívalo en Ajustes › Notificaciones › Gota y vuelve a intentarlo.',
    denegadoSinPregunta: 'iOS no mostró la pregunta. Si abriste esta página desde Gota, ábrela en Safari, añádela a la pantalla de inicio y ábrela desde su icono. Si antes elegiste «No permitir», actívalo en Ajustes › Notificaciones › Gota.',
    sinElegir: 'No se eligió nada. Vuelve a tocar el botón y elige «Permitir».',
    error: 'No se pudieron activar los avisos. Revisa la conexión y vuelve a intentarlo.',
    apagado: 'Avisos desactivados.',
    destinoMalo: 'La dirección de la PC no es de tu red de casa; por seguridad no se envía nada.',
    claveMala: 'Los datos de la PC no son válidos. Repite desde la página de la PC.',
    abrirTitulo: 'Abrir en tu PC',
    abrirTexto: 'El iPhone no abrió la página de tu PC desde el aviso. Tócalo aquí para abrirla.',
    abrirBoton: 'Abrir la página de la PC',
    abrirMalo: 'Ese enlace no es de tu red de casa; no se abre.',
    privacidad: 'Esta página no guarda nada fuera de tu iPhone ni usa servicios de terceros. Los avisos van de tu PC al servicio de Apple, cifrados.'
  },
  en: {
    sinDatosTitulo: 'Open this page from your PC',
    sinDatosTexto: 'Your PC’s details are missing. Open the “PC notifications” link on Gota’s pairing page on your PC (using this same iPhone) and repeat the steps.',
    instalarTitulo: 'First, add it to your Home Screen',
    instalarTexto: 'iPhone only allows notifications for pages that are on the Home Screen.',
    dibujoTitulo: 'Share, Add to Home Screen, open from the icon',
    instalarPaso1: 'In Safari, tap Share (the box with the arrow pointing up).',
    instalarPaso2: 'Tap “Add to Home Screen”, then “Add”.',
    instalarPaso3: 'Close Safari and open Gota from the new icon on your Home Screen. Continue from there.',
    sinSoporteTitulo: 'This iPhone can’t receive notifications here',
    sinSoporteTexto: 'It needs iOS 16.4 or later, and this page must be opened from its Home Screen icon.',
    activarTitulo: 'Notifications from your PC',
    activarTexto: 'Gota will notify you here when your PC has something for you: a finished download, a timer, a photo. Notifications pass encrypted through Apple’s service.',
    destino: 'Your iPhone will be registered with your PC at:',
    activarBoton: 'Turn on notifications',
    reenviarBoton: 'Send to the PC again',
    apagarBoton: 'Turn off notifications',
    pidiendo: 'Asking for permission…',
    suscribiendo: 'Turning on…',
    enviando: 'Sending to your PC…',
    activos: 'Notifications are on for this iPhone.',
    denegado: 'Permission is denied. Turn it on in Settings › Notifications › Gota and try again.',
    denegadoSinPregunta: 'iOS didn’t ask. If you opened this page from Gota, open it in Safari, add it to your Home Screen and open it from its icon. If you chose “Don’t Allow” before, turn it on in Settings › Notifications › Gota.',
    sinElegir: 'Nothing was chosen. Tap the button again and choose “Allow”.',
    error: 'Couldn’t turn on notifications. Check your connection and try again.',
    apagado: 'Notifications are off.',
    destinoMalo: 'The PC address isn’t on your home network; nothing is sent, for safety.',
    claveMala: 'The PC’s details aren’t valid. Start again from the PC page.',
    abrirTitulo: 'Open on your PC',
    abrirTexto: 'The iPhone didn’t open your PC’s page from the notification. Tap here to open it.',
    abrirBoton: 'Open the PC page',
    abrirMalo: 'That link isn’t on your home network; it won’t open.',
    privacidad: 'This page stores nothing outside your iPhone and uses no third-party services. Notifications go from your PC to Apple’s service, encrypted.'
  },
  'zh-Hans': {
    sinDatosTitulo: '请从电脑上打开此页面',
    sinDatosTexto: '缺少电脑的信息。请在电脑上 Gota 的配对页面中，用这部 iPhone 打开“电脑通知”链接，然后重复这些步骤。',
    instalarTitulo: '首先，添加到主屏幕',
    instalarTexto: 'iPhone 只允许已添加到主屏幕的网页发送通知。',
    dibujoTitulo: '分享、添加到主屏幕、从图标打开',
    instalarPaso1: '在 Safari 中点按“分享”（带向上箭头的方框）。',
    instalarPaso2: '点按“添加到主屏幕”，然后点按“添加”。',
    instalarPaso3: '关闭 Safari，从主屏幕上的新图标打开 Gota，然后继续。',
    sinSoporteTitulo: '这部 iPhone 无法在此接收通知',
    sinSoporteTexto: '需要 iOS 16.4 或更高版本，并且必须从主屏幕图标打开此页面。',
    activarTitulo: '来自电脑的通知',
    activarTexto: '当电脑有事找你时，Gota 会在这里通知你：下载完成、计时器、照片。通知经 Apple 服务加密传输。',
    destino: '你的 iPhone 将登记到电脑：',
    activarBoton: '开启通知',
    reenviarBoton: '重新发送给电脑',
    apagarBoton: '关闭通知',
    pidiendo: '正在请求权限…',
    suscribiendo: '正在开启…',
    enviando: '正在发送给电脑…',
    activos: '此 iPhone 已开启通知。',
    denegado: '权限被拒绝。请在“设置 › 通知 › Gota”中开启后重试。',
    denegadoSinPregunta: 'iOS 没有弹出询问。如果你是从 Gota 打开此页面的，请在 Safari 中打开它，添加到主屏幕，然后从它的图标打开。如果之前选了“不允许”，请在“设置 › 通知 › Gota”中开启。',
    sinElegir: '没有做出选择。请再次点按按钮并选择“允许”。',
    error: '无法开启通知。请检查网络后重试。',
    apagado: '通知已关闭。',
    destinoMalo: '电脑地址不在你的家庭网络中；出于安全考虑不会发送任何内容。',
    claveMala: '电脑的信息无效。请从电脑页面重新开始。',
    abrirTitulo: '在电脑上打开',
    abrirTexto: 'iPhone 没有从通知打开电脑的页面。点按此处打开。',
    abrirBoton: '打开电脑页面',
    abrirMalo: '该链接不在你的家庭网络中，不会打开。',
    privacidad: '此页面不会在 iPhone 之外保存任何内容，也不使用第三方服务。通知从电脑经加密发送到 Apple 服务。'
  },
  ja: {
    sinDatosTitulo: 'PC からこのページを開いてください',
    sinDatosTexto: 'PC の情報がありません。PC の Gota のペアリングページにある「PC の通知」リンクを、この iPhone で開き、手順をやり直してください。',
    instalarTitulo: 'まずホーム画面に追加します',
    instalarTexto: 'iPhone では、ホーム画面にあるページだけが通知を受け取れます。',
    dibujoTitulo: '共有、ホーム画面に追加、アイコンから開く',
    instalarPaso1: 'Safari で「共有」（上向き矢印の付いた四角）をタップします。',
    instalarPaso2: '「ホーム画面に追加」をタップし、続けて「追加」をタップします。',
    instalarPaso3: 'Safari を閉じ、ホーム画面の新しいアイコンから Gota を開いて、そこから続けます。',
    sinSoporteTitulo: 'この iPhone ではここで通知を受け取れません',
    sinSoporteTexto: 'iOS 16.4 以降が必要で、ホーム画面のアイコンからこのページを開く必要があります。',
    activarTitulo: 'PC からの通知',
    activarTexto: 'ダウンロード完了、タイマー、写真など、PC からのお知らせを Gota がここでお知らせします。通知は暗号化されて Apple のサービスを通ります。',
    destino: 'この iPhone を次の PC に登録します：',
    activarBoton: '通知をオンにする',
    reenviarBoton: 'PC にもう一度送る',
    apagarBoton: '通知をオフにする',
    pidiendo: '許可を求めています…',
    suscribiendo: 'オンにしています…',
    enviando: 'PC に送っています…',
    activos: 'この iPhone の通知はオンです。',
    denegado: '許可が拒否されています。「設定 › 通知 › Gota」でオンにして、もう一度お試しください。',
    denegadoSinPregunta: 'iOS が確認を表示しませんでした。Gota からこのページを開いた場合は、Safari で開いてホーム画面に追加し、そのアイコンから開いてください。以前に「許可しない」を選んだ場合は、「設定 › 通知 › Gota」でオンにしてください。',
    sinElegir: '何も選択されませんでした。もう一度ボタンをタップして「許可」を選んでください。',
    error: '通知をオンにできませんでした。接続を確認して、もう一度お試しください。',
    apagado: '通知をオフにしました。',
    destinoMalo: 'PC のアドレスが家庭内ネットワークのものではないため、安全のため何も送信しません。',
    claveMala: 'PC の情報が正しくありません。PC のページからやり直してください。',
    abrirTitulo: 'PC で開く',
    abrirTexto: '通知から PC のページを開けませんでした。ここをタップして開いてください。',
    abrirBoton: 'PC のページを開く',
    abrirMalo: 'このリンクは家庭内ネットワークのものではないため、開きません。',
    privacidad: 'このページは iPhone の外に何も保存せず、第三者のサービスも使いません。通知は PC から Apple のサービスへ暗号化されて送られます。'
  },
  ko: {
    sinDatosTitulo: 'PC에서 이 페이지를 열어 주세요',
    sinDatosTexto: 'PC 정보가 없습니다. PC의 Gota 연결 페이지에서 “PC 알림” 링크를 이 iPhone으로 열고 단계를 다시 진행해 주세요.',
    instalarTitulo: '먼저 홈 화면에 추가하세요',
    instalarTexto: 'iPhone은 홈 화면에 있는 페이지에만 알림을 허용합니다.',
    dibujoTitulo: '공유, 홈 화면에 추가, 아이콘으로 열기',
    instalarPaso1: 'Safari에서 공유(위쪽 화살표가 있는 상자)를 탭하세요.',
    instalarPaso2: '“홈 화면에 추가”를 탭한 다음 “추가”를 탭하세요.',
    instalarPaso3: 'Safari를 닫고 홈 화면의 새 아이콘으로 Gota를 연 다음 거기서 계속하세요.',
    sinSoporteTitulo: '이 iPhone은 여기서 알림을 받을 수 없습니다',
    sinSoporteTexto: 'iOS 16.4 이상이 필요하며, 홈 화면 아이콘으로 이 페이지를 열어야 합니다.',
    activarTitulo: 'PC 알림',
    activarTexto: '다운로드 완료, 타이머, 사진처럼 PC에 알릴 일이 있으면 Gota가 여기로 알려 드립니다. 알림은 암호화되어 Apple 서비스를 거칩니다.',
    destino: '이 iPhone이 다음 PC에 등록됩니다:',
    activarBoton: '알림 켜기',
    reenviarBoton: 'PC로 다시 보내기',
    apagarBoton: '알림 끄기',
    pidiendo: '권한을 요청하는 중…',
    suscribiendo: '켜는 중…',
    enviando: 'PC로 보내는 중…',
    activos: '이 iPhone의 알림이 켜져 있습니다.',
    denegado: '권한이 거부되었습니다. 설정 › 알림 › Gota에서 켠 다음 다시 시도하세요.',
    denegadoSinPregunta: 'iOS가 묻지 않았습니다. Gota에서 이 페이지를 열었다면 Safari에서 열고 홈 화면에 추가한 다음 그 아이콘으로 여세요. 이전에 “허용 안 함”을 선택했다면 설정 › 알림 › Gota에서 켜세요.',
    sinElegir: '아무것도 선택하지 않았습니다. 버튼을 다시 탭하고 “허용”을 선택하세요.',
    error: '알림을 켜지 못했습니다. 연결을 확인하고 다시 시도하세요.',
    apagado: '알림이 꺼졌습니다.',
    destinoMalo: 'PC 주소가 집 네트워크의 주소가 아니어서 안전을 위해 아무것도 보내지 않습니다.',
    claveMala: 'PC 정보가 올바르지 않습니다. PC 페이지에서 다시 시작하세요.',
    abrirTitulo: 'PC에서 열기',
    abrirTexto: '알림에서 PC 페이지가 열리지 않았습니다. 여기를 탭해 여세요.',
    abrirBoton: 'PC 페이지 열기',
    abrirMalo: '이 링크는 집 네트워크의 주소가 아니어서 열지 않습니다.',
    privacidad: '이 페이지는 iPhone 밖에 아무것도 저장하지 않으며 타사 서비스를 쓰지 않습니다. 알림은 PC에서 Apple 서비스로 암호화되어 전달됩니다.'
  },
  'pt-BR': {
    sinDatosTitulo: 'Abra esta página pelo seu PC',
    sinDatosTexto: 'Faltam os dados do seu PC. Abra o link “Avisos do PC” na página de conexão do Gota no PC (com este mesmo iPhone) e repita os passos.',
    instalarTitulo: 'Primeiro, coloque na tela de início',
    instalarTexto: 'O iPhone só permite avisos de páginas que estão na tela de início.',
    dibujoTitulo: 'Compartilhar, Adicionar à Tela de Início, abrir pelo ícone',
    instalarPaso1: 'No Safari, toque em Compartilhar (o quadrado com a seta para cima).',
    instalarPaso2: 'Toque em “Adicionar à Tela de Início” e depois em “Adicionar”.',
    instalarPaso3: 'Feche o Safari e abra o Gota pelo novo ícone da tela de início. Continue de lá.',
    sinSoporteTitulo: 'Este iPhone não pode receber avisos aqui',
    sinSoporteTexto: 'É preciso ter o iOS 16.4 ou mais recente e abrir esta página pelo ícone da tela de início.',
    activarTitulo: 'Avisos do seu PC',
    activarTexto: 'O Gota avisa você aqui quando o PC tiver algo para você: um download pronto, um temporizador, uma foto. Os avisos passam criptografados pelo serviço da Apple.',
    destino: 'Seu iPhone será registrado no PC em:',
    activarBoton: 'Ativar avisos',
    reenviarBoton: 'Enviar de novo ao PC',
    apagarBoton: 'Desativar avisos',
    pidiendo: 'Pedindo permissão…',
    suscribiendo: 'Ativando…',
    enviando: 'Enviando ao seu PC…',
    activos: 'Avisos ativados neste iPhone.',
    denegado: 'A permissão foi negada. Ative em Ajustes › Notificações › Gota e tente de novo.',
    denegadoSinPregunta: 'O iOS não perguntou. Se você abriu esta página pelo Gota, abra-a no Safari, adicione à Tela de Início e abra pelo ícone. Se antes escolheu “Não Permitir”, ative em Ajustes › Notificações › Gota.',
    sinElegir: 'Nada foi escolhido. Toque no botão de novo e escolha “Permitir”.',
    error: 'Não foi possível ativar os avisos. Verifique a conexão e tente de novo.',
    apagado: 'Avisos desativados.',
    destinoMalo: 'O endereço do PC não é da sua rede de casa; por segurança, nada é enviado.',
    claveMala: 'Os dados do PC não são válidos. Recomece pela página do PC.',
    abrirTitulo: 'Abrir no seu PC',
    abrirTexto: 'O iPhone não abriu a página do seu PC pelo aviso. Toque aqui para abri-la.',
    abrirBoton: 'Abrir a página do PC',
    abrirMalo: 'Esse link não é da sua rede de casa; não será aberto.',
    privacidad: 'Esta página não guarda nada fora do seu iPhone nem usa serviços de terceiros. Os avisos vão do seu PC ao serviço da Apple, criptografados.'
  },
  ru: {
    sinDatosTitulo: 'Откройте эту страницу с компьютера',
    sinDatosTexto: 'Нет данных о вашем компьютере. Откройте ссылку «Уведомления с ПК» на странице подключения Gota на компьютере (с этого же iPhone) и повторите шаги.',
    instalarTitulo: 'Сначала добавьте её на экран «Домой»',
    instalarTexto: 'iPhone разрешает уведомления только страницам, которые добавлены на экран «Домой».',
    dibujoTitulo: 'Поделиться, На экран «Домой», открыть по значку',
    instalarPaso1: 'В Safari нажмите «Поделиться» (квадрат со стрелкой вверх).',
    instalarPaso2: 'Нажмите «На экран „Домой“», затем «Добавить».',
    instalarPaso3: 'Закройте Safari и откройте Gota по новому значку на экране «Домой». Продолжайте оттуда.',
    sinSoporteTitulo: 'Этот iPhone не может получать здесь уведомления',
    sinSoporteTexto: 'Нужна iOS 16.4 или новее, а страницу нужно открыть по значку на экране «Домой».',
    activarTitulo: 'Уведомления с вашего компьютера',
    activarTexto: 'Gota сообщит вам здесь, когда у компьютера будет что-то для вас: загрузка завершена, сработал таймер, пришло фото. Уведомления проходят через сервис Apple в зашифрованном виде.',
    destino: 'Ваш iPhone будет зарегистрирован на компьютере по адресу:',
    activarBoton: 'Включить уведомления',
    reenviarBoton: 'Отправить на компьютер ещё раз',
    apagarBoton: 'Выключить уведомления',
    pidiendo: 'Запрашиваем разрешение…',
    suscribiendo: 'Включаем…',
    enviando: 'Отправляем на компьютер…',
    activos: 'Уведомления на этом iPhone включены.',
    denegado: 'Разрешение отклонено. Включите его в Настройки › Уведомления › Gota и повторите.',
    denegadoSinPregunta: 'iOS не спросил. Если вы открыли эту страницу из Gota, откройте её в Safari, добавьте на экран «Домой» и откройте с её значка. Если раньше вы выбрали «Не разрешать», включите в Настройки › Уведомления › Gota.',
    sinElegir: 'Ничего не выбрано. Нажмите кнопку ещё раз и выберите «Разрешить».',
    error: 'Не удалось включить уведомления. Проверьте подключение и повторите.',
    apagado: 'Уведомления выключены.',
    destinoMalo: 'Адрес компьютера не из вашей домашней сети; из соображений безопасности ничего не отправляется.',
    claveMala: 'Данные компьютера недействительны. Начните заново со страницы на компьютере.',
    abrirTitulo: 'Открыть на компьютере',
    abrirTexto: 'iPhone не открыл страницу вашего компьютера из уведомления. Нажмите здесь, чтобы открыть её.',
    abrirBoton: 'Открыть страницу компьютера',
    abrirMalo: 'Эта ссылка не из вашей домашней сети; она не откроется.',
    privacidad: 'Эта страница ничего не хранит за пределами вашего iPhone и не использует сторонние сервисы. Уведомления идут с компьютера в сервис Apple в зашифрованном виде.'
  },
  de: {
    sinDatosTitulo: 'Öffne diese Seite von deinem PC aus',
    sinDatosTexto: 'Die Angaben deines PCs fehlen. Öffne auf dem PC auf der Kopplungsseite von Gota den Link „PC-Mitteilungen“ (mit demselben iPhone) und wiederhole die Schritte.',
    instalarTitulo: 'Zuerst auf den Home-Bildschirm legen',
    instalarTexto: 'Das iPhone erlaubt Mitteilungen nur für Seiten, die auf dem Home-Bildschirm liegen.',
    dibujoTitulo: 'Teilen, Zum Home-Bildschirm, über das Symbol öffnen',
    instalarPaso1: 'Tippe in Safari auf „Teilen“ (das Quadrat mit dem Pfeil nach oben).',
    instalarPaso2: 'Tippe auf „Zum Home-Bildschirm“ und dann auf „Hinzufügen“.',
    instalarPaso3: 'Schließe Safari und öffne Gota über das neue Symbol auf dem Home-Bildschirm. Mach dort weiter.',
    sinSoporteTitulo: 'Dieses iPhone kann hier keine Mitteilungen empfangen',
    sinSoporteTexto: 'Es braucht iOS 16.4 oder neuer, und die Seite muss über das Symbol auf dem Home-Bildschirm geöffnet werden.',
    activarTitulo: 'Mitteilungen von deinem PC',
    activarTexto: 'Gota meldet sich hier, wenn dein PC etwas für dich hat: einen fertigen Download, einen Timer, ein Foto. Die Mitteilungen laufen verschlüsselt über den Dienst von Apple.',
    destino: 'Dein iPhone wird am PC angemeldet unter:',
    activarBoton: 'Mitteilungen aktivieren',
    reenviarBoton: 'Erneut an den PC senden',
    apagarBoton: 'Mitteilungen deaktivieren',
    pidiendo: 'Berechtigung wird angefragt …',
    suscribiendo: 'Wird aktiviert …',
    enviando: 'Wird an deinen PC gesendet …',
    activos: 'Mitteilungen sind auf diesem iPhone aktiviert.',
    denegado: 'Die Berechtigung wurde abgelehnt. Aktiviere sie unter Einstellungen › Mitteilungen › Gota und versuche es erneut.',
    denegadoSinPregunta: 'iOS hat nicht gefragt. Wenn du diese Seite aus Gota geöffnet hast, öffne sie in Safari, füge sie zum Home-Bildschirm hinzu und öffne sie über ihr Symbol. Wenn du vorher „Nicht erlauben“ gewählt hast, aktiviere sie unter Einstellungen › Mitteilungen › Gota.',
    sinElegir: 'Es wurde nichts gewählt. Tippe noch einmal auf die Taste und wähle „Erlauben“.',
    error: 'Mitteilungen konnten nicht aktiviert werden. Prüfe die Verbindung und versuche es erneut.',
    apagado: 'Mitteilungen sind deaktiviert.',
    destinoMalo: 'Die PC-Adresse gehört nicht zu deinem Heimnetz; aus Sicherheitsgründen wird nichts gesendet.',
    claveMala: 'Die Angaben des PCs sind ungültig. Beginne erneut auf der PC-Seite.',
    abrirTitulo: 'Auf dem PC öffnen',
    abrirTexto: 'Das iPhone hat die Seite deines PCs nicht über die Mitteilung geöffnet. Tippe hier, um sie zu öffnen.',
    abrirBoton: 'PC-Seite öffnen',
    abrirMalo: 'Dieser Link gehört nicht zu deinem Heimnetz; er wird nicht geöffnet.',
    privacidad: 'Diese Seite speichert nichts außerhalb deines iPhones und nutzt keine Dienste Dritter. Mitteilungen gehen verschlüsselt von deinem PC an den Dienst von Apple.'
  },
  fr: {
    sinDatosTitulo: 'Ouvrez cette page depuis votre PC',
    sinDatosTexto: 'Les informations de votre PC manquent. Ouvrez le lien « Notifications du PC » sur la page d’association de Gota, sur le PC (avec ce même iPhone), puis recommencez les étapes.',
    instalarTitulo: 'D’abord, ajoutez-la à l’écran d’accueil',
    instalarTexto: 'L’iPhone n’autorise les notifications que pour les pages placées sur l’écran d’accueil.',
    dibujoTitulo: 'Partager, Sur l’écran d’accueil, ouvrir depuis l’icône',
    instalarPaso1: 'Dans Safari, touchez Partager (le carré avec la flèche vers le haut).',
    instalarPaso2: 'Touchez « Sur l’écran d’accueil », puis « Ajouter ».',
    instalarPaso3: 'Fermez Safari et ouvrez Gota depuis la nouvelle icône de l’écran d’accueil. Continuez à partir de là.',
    sinSoporteTitulo: 'Cet iPhone ne peut pas recevoir de notifications ici',
    sinSoporteTexto: 'Il faut iOS 16.4 ou plus récent, et ouvrir cette page depuis l’icône de l’écran d’accueil.',
    activarTitulo: 'Notifications de votre PC',
    activarTexto: 'Gota vous prévient ici quand votre PC a quelque chose pour vous : un téléchargement terminé, un minuteur, une photo. Les notifications transitent chiffrées par le service d’Apple.',
    destino: 'Votre iPhone sera enregistré auprès du PC à l’adresse :',
    activarBoton: 'Activer les notifications',
    reenviarBoton: 'Renvoyer au PC',
    apagarBoton: 'Désactiver les notifications',
    pidiendo: 'Demande d’autorisation…',
    suscribiendo: 'Activation…',
    enviando: 'Envoi à votre PC…',
    activos: 'Les notifications sont activées sur cet iPhone.',
    denegado: 'L’autorisation est refusée. Activez-la dans Réglages › Notifications › Gota, puis réessayez.',
    denegadoSinPregunta: 'iOS n’a pas posé la question. Si vous avez ouvert cette page depuis Gota, ouvrez-la dans Safari, ajoutez-la à l’écran d’accueil et ouvrez-la depuis son icône. Si vous aviez choisi « Ne pas autoriser », activez-la dans Réglages › Notifications › Gota.',
    sinElegir: 'Aucun choix n’a été fait. Touchez à nouveau le bouton et choisissez « Autoriser ».',
    error: 'Impossible d’activer les notifications. Vérifiez la connexion et réessayez.',
    apagado: 'Notifications désactivées.',
    destinoMalo: 'L’adresse du PC n’est pas sur votre réseau domestique ; par sécurité, rien n’est envoyé.',
    claveMala: 'Les informations du PC ne sont pas valides. Recommencez depuis la page du PC.',
    abrirTitulo: 'Ouvrir sur votre PC',
    abrirTexto: 'L’iPhone n’a pas ouvert la page de votre PC depuis la notification. Touchez ici pour l’ouvrir.',
    abrirBoton: 'Ouvrir la page du PC',
    abrirMalo: 'Ce lien n’est pas sur votre réseau domestique ; il ne s’ouvre pas.',
    privacidad: 'Cette page ne conserve rien en dehors de votre iPhone et n’utilise aucun service tiers. Les notifications vont de votre PC au service d’Apple, chiffrées.'
  }
};

function idioma() {
  for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'])) {
    const c = String(l).toLowerCase();
    if (c.startsWith('zh')) return 'zh-Hans';
    if (c.startsWith('pt')) return 'pt-BR';
    const base = c.split('-')[0];
    if (TEXTOS[base]) return base;
  }
  return 'en';
}
const LANG = idioma();
const T = (clave) => TEXTOS[LANG][clave] || TEXTOS.en[clave] || clave;
document.documentElement.lang = LANG;
for (const el of document.querySelectorAll('[data-t]')) el.textContent = T(el.dataset.t);
const titulo = document.getElementById('dibujoTitulo');
if (titulo) titulo.textContent = T('dibujoTitulo');

// ---- Utilidades ----
const $ = (id) => document.getElementById(id);
const mostrar = (id, si) => { $(id).hidden = !si; };

function base64url(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function desdeBase64url(texto) {
  const b = atob(texto.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((texto.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

// Solo direcciones de la red de casa: si no, un enlace ajeno podría hacer que el iPhone mande su suscripción a un extraño
// (que traería su propia clave VAPID) y lo llene de avisos. El navegador ya normalizó la dirección (IPv4 en decimal con
// puntos, IPv6 comprimida y entre corchetes, minúsculas). Acepta: IPv4 privada (10/8, 172.16/12, 192.168/16), de enlace
// (169.254/16) y local (127/8); IPv6 ULA (fc00::/7), de enlace (fe80::/10) y ::1; nombres .local, .localdomain y .lan;
// y un nombre de equipo sin dominio («mi-pc»).
function esRedLocal(url) {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  if (url.username || url.password) return false;
  const h = url.hostname.toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.localdomain') || h.endsWith('.lan')) return true;
  // El primer grupo tiene que tener sus 4 cifras: «[fd::1]» es 00fd::1, que no es ULA.
  if (h.startsWith('[')) return /^\[f[cd][0-9a-f]{2}:/.test(h) || /^\[fe[89ab][0-9a-f]:/.test(h) || h === '[::1]';
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    return a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254);
  }
  return !h.includes('.'); // nombre de equipo sin dominio, como «mi-pc»
}

function destinoDe(pc) {
  try {
    const u = new URL(pc);
    if (!esRedLocal(u)) return null;
    if (!u.pathname.endsWith('/')) u.pathname += '/';
    u.search = '';
    u.hash = '';
    return u;
  } catch (e) { return null; }
}
function claveValida(k) {
  try { const b = desdeBase64url(k || ''); return b.length === 65 && b[0] === 4; } catch (e) { return false; }
}

// La PC y su clave van juntas: las dos del fragmento o las dos de lo guardado, nunca una de cada lado (un enlace con solo
// «#k=» haría que la web app rehiciera la suscripción de la PC de siempre con una clave ajena y la dejara sin avisos).
// Solo se guarda un par válido: un enlace con una dirección ajena no borra la PC buena.
function leerDatos() {
  const hash = new URLSearchParams(location.hash.replace(/^#/, ''));
  let pc = hash.get('pc');
  let k = hash.get('k');
  try {
    if (pc && k) { if (destinoDe(pc) && claveValida(k)) { localStorage.setItem('gota.pc', pc); localStorage.setItem('gota.k', k); } }
    else if (!pc && !k) { pc = localStorage.getItem('gota.pc'); k = localStorage.getItem('gota.k'); }
  } catch (e) { /* sin almacenamiento: solo sirve lo del fragmento */ }
  return { pc: pc && k ? pc : null, k: pc && k ? k : null, abrir: hash.get('abrir') };
}

function estado(texto, clase) {
  const e = $('estado');
  e.textContent = texto || '';
  e.className = 'estado' + (clase ? ' ' + clase : '');
}

// ---- Pantalla ----
const esIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const comoApp = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
const hayPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const datos = leerDatos();
const destinoDeLaPc = () => destinoDe(datos.pc);

// El registro del worker se pide al entrar; si falla, «ready» no se cumpliría nunca y el botón quedaría en «Activando…».
let registro = null;
async function suscripcionActual() {
  if (!registro) throw new Error('sin service worker');
  await registro;
  const reg = await Promise.race([
    navigator.serviceWorker.ready,
    new Promise((_, no) => setTimeout(() => no(new Error('el service worker no arrancó')), 10000)),
  ]);
  return { reg, sub: await reg.pushManager.getSubscription() };
}

function mandarALaPc(sub) {
  const destino = destinoDeLaPc();
  const j = sub.toJSON();
  const json = JSON.stringify({ endpoint: j.endpoint, keys: { p256dh: j.keys.p256dh, auth: j.keys.auth } });
  destino.pathname += 'avisos';
  destino.hash = 's=' + base64url(new TextEncoder().encode(json));
  estado(T('enviando'));
  location.href = destino.href;
}

async function activar() {
  const boton = $('botonActivar');
  boton.disabled = true;
  try {
    estado(T('pidiendo'));
    // Se pide el permiso aquí, dentro del toque: iOS no lo da si no viene de un gesto.
    const antes = Date.now();
    const permiso = await Notification.requestPermission();
    if (permiso !== 'granted') {
      // Un «no» en el acto es que iOS no preguntó: la página se abrió dentro de otra web app (no desde su icono) o ya
      // se había dicho que no. Si hubo pregunta, la persona tardó en contestar.
      const sinPregunta = permiso === 'denied' && Date.now() - antes < 700;
      estado(T(permiso === 'default' ? 'sinElegir' : sinPregunta ? 'denegadoSinPregunta' : 'denegado'), 'mal');
      return;
    }
    estado(T('suscribiendo'));
    const { reg, sub: previa } = await suscripcionActual();
    let sub = previa;
    if (sub) {
      // Una suscripción hecha con otra clave de la PC no sirve: se rehace.
      const clave = sub.options && sub.options.applicationServerKey ? base64url(new Uint8Array(sub.options.applicationServerKey)) : null;
      if (clave && clave !== datos.k) { await sub.unsubscribe(); sub = null; }
    }
    sub = sub || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: desdeBase64url(datos.k) });
    mandarALaPc(sub);
  } catch (e) {
    estado(T('error'), 'mal');
  } finally {
    boton.disabled = false;
  }
}

async function iniciar() {
  if (datos.abrir) {
    try {
      const u = new URL(datos.abrir);
      mostrar('abrir', true);
      if (esRedLocal(u)) { $('abrirHost').textContent = u.host; $('abrirEnlace').href = u.href; }
      else { $('abrirHost').textContent = T('abrirMalo'); $('abrirEnlace').hidden = true; }
    } catch (e) { /* enlace roto: se sigue con lo demás */ }
  }

  if (esIos && !comoApp) { mostrar('instalar', true); return; }
  if (!hayPush) { mostrar('sinSoporte', true); return; }
  if (datos.abrir && !datos.pc) return;
  if (!datos.pc || !datos.k) { if (!datos.abrir) mostrar('sinDatos', true); return; }

  const destino = destinoDeLaPc();
  if (!destino) { mostrar('activar', true); $('botonActivar').hidden = true; estado(T('destinoMalo'), 'mal'); return; }
  if (!claveValida(datos.k)) { mostrar('activar', true); $('botonActivar').hidden = true; estado(T('claveMala'), 'mal'); return; }

  $('destinoHost').textContent = destino.host;
  // Los botones responden desde que se ven; el registro del worker sigue mientras tanto.
  registro = navigator.serviceWorker.register('sw.js', { scope: './' });
  registro.catch(() => { /* sin worker no hay avisos: activar() lo dice */ });
  $('botonActivar').addEventListener('click', activar);
  $('botonReenviar').addEventListener('click', async () => {
    try {
      const { sub } = await suscripcionActual();
      if (sub) mandarALaPc(sub); else estado(T('error'), 'mal');
    } catch (e) { estado(T('error'), 'mal'); }
  });
  $('botonApagar').addEventListener('click', async () => {
    try {
      const { sub } = await suscripcionActual();
      if (sub) await sub.unsubscribe();
    } catch (e) { estado(T('error'), 'mal'); return; }
    $('botonReenviar').hidden = true;
    $('botonApagar').hidden = true;
    $('botonActivar').hidden = false;
    estado(T('apagado'));
  });
  mostrar('activar', true);

  try {
    const { sub } = await suscripcionActual();
    if (sub && Notification.permission === 'granted') {
      $('botonActivar').hidden = true;
      $('botonReenviar').hidden = false;
      $('botonApagar').hidden = false;
      estado(T('activos'), 'bien');
    } else if (Notification.permission === 'denied') {
      estado(T('denegado'), 'mal');
    }
  } catch (e) { /* se queda el botón de activar */ }
}

iniciar();
