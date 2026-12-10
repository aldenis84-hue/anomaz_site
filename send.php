<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // 1. Защита от спам-ботов (Honeypot)
    if (!empty($_POST["website"])) {
        exit; // Если скрытое поле заполнено — это бот, молча завершаем работу
    }

    // 2. Настройки
    $recipient = "info@anomaz.ru"; // Ваша почта
    $from_email = "no-reply@anomaz.ru"; // Техническая почта (должна быть на домене)
    $subject = "Новое сообщение с сайта anomaz.ru";

    // 3. Собираем данные из формы
    $email_content = "Данные из формы:\n\n";
    foreach ($_POST as $key => $value) {
        if ($key !== 'website' && is_string($value) && !empty($value)) {
            $email_content .= htmlspecialchars($key) . ": " . htmlspecialchars($value) . "\n";
        }
    }

    // 4. Обработка прикрепленных файлов
    $upload_dir = __DIR__ . '/uploads/';
    if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0755, true);
    }
    
    if (!empty($_FILES['Файлы']['name'][0])) {
        $email_content .= "\nПрикрепленные файлы (ссылки):\n";
        $total = count($_FILES['Файлы']['name']);
        for ($i = 0; $i < $total; $i++) {
            $tmpFilePath = $_FILES['Файлы']['tmp_name'][$i];
            if ($tmpFilePath != "") {
                $newFileName = time() . '_' . basename($_FILES['Файлы']['name'][$i]);
                $newFilePath = $upload_dir . $newFileName;
                if (move_uploaded_file($tmpFilePath, $newFilePath)) {
                    $email_content .= "https://anomaz.ru/uploads/" . $newFileName . "\n";
                }
            }
        }
    }

    // 5. Заголовки (чтобы письма не попадали в спам)
    $headers = "From: " . $from_email . "\r\n";
    $headers .= "Reply-To: " . $from_email . "\r\n";
    $headers .= "Content-Type: text/plain; charset=utf-8\r\n";

    // 6. Отправка
    if (mail($recipient, $subject, $email_content, $headers)) {
        // Успех — перенаправляем на страницу благодарности
        header("Location: https://anomaz.ru/thanks.html");
        exit;
    } else {
        echo "Ошибка при отправке. Попробуйте позже.";
    }
} else {
    http_response_code(403);
    echo "Доступ запрещен.";
}
?>