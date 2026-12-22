package com.example.myapplication;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;
import android.widget.EditText;
import android.widget.RadioButton;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

import java.util.Random;

public class MainActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        EditText etCount = findViewById(R.id.etCount);
        EditText etMin = findViewById(R.id.etMin);
        EditText etMax = findViewById(R.id.etMax);
        RadioButton rbAscending = findViewById(R.id.rbAscending);
        Button btnGenerate = findViewById(R.id.btnGenerate);
        TextView tvError = findViewById(R.id.tvError);

        btnGenerate.setOnClickListener(v -> {
            tvError.setText("");

            String countStr = etCount.getText().toString().trim();
            String minStr = etMin.getText().toString().trim();
            String maxStr = etMax.getText().toString().trim();

            if (countStr.isEmpty() || minStr.isEmpty() || maxStr.isEmpty()) {
                showError(tvError, "Пожалуйста, заполните все поля!");
                return;
            }

            int count, min, max;
            try {
                count = Integer.parseInt(countStr);
                min = Integer.parseInt(minStr);
                max = Integer.parseInt(maxStr);
            } catch (NumberFormatException e) {
                showError(tvError, "Недопустимый ввод данных: введите целые числа!");
                return;
            }

            if (count <= 0) {
                showError(tvError, "Недопустимый ввод: количество чисел должно быть больше 0!");
                return;
            }

            if (count > 500) {
                showError(tvError, "Слишком большое количество (максимум 500 для наглядности).");
                return;
            }

            if (min > max) {
                showError(tvError, "Недопустимый ввод: минимум не может быть больше максимума!");
                return;
            }

            Random random = new Random();
            int[] numbers = new int[count];
            for (int i = 0; i < count; i++) {
                numbers[i] = random.nextInt(max - min + 1) + min;
            }

            boolean isAscending = rbAscending.isChecked();

            Intent intent = new Intent(MainActivity.this, ResultActivity.class);
            intent.putExtra("NUMBERS", numbers);
            intent.putExtra("IS_ASCENDING", isAscending);
            startActivity(intent);
        });
    }

    private void showError(TextView tvError, String message) {
        tvError.setText(message);
        Toast.makeText(this, message, Toast.LENGTH_SHORT).show();
    }
}
