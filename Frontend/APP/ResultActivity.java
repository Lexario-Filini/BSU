package com.example.myapplication;

import android.os.Bundle;
import android.view.GestureDetector;
import android.view.MotionEvent;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

import java.util.Arrays;

public class ResultActivity extends AppCompatActivity {

    private GestureDetector gestureDetector;
    private int[] originalNumbers;
    private boolean isAscending = true;

    private TextView tvOriginal;
    private TextView tvSorted;
    private TextView tvSortOrderLabel;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_result);

        tvOriginal = findViewById(R.id.tvOriginal);
        tvSorted = findViewById(R.id.tvSorted);
        tvSortOrderLabel = findViewById(R.id.tvSortOrderLabel);
        Button btnBack = findViewById(R.id.btnBack);
        LinearLayout rootLayout = findViewById(R.id.resultRootLayout);

        originalNumbers = getIntent().getIntArrayExtra("NUMBERS");
        if (originalNumbers == null) {
            originalNumbers = new int[0];
        }
        isAscending = getIntent().getBooleanExtra("IS_ASCENDING", true);

        updateDisplay();

        btnBack.setOnClickListener(v -> finish());

        gestureDetector = new GestureDetector(this, new GestureDetector.SimpleOnGestureListener() {
            private static final int SWIPE_THRESHOLD = 100;
            private static final int SWIPE_VELOCITY_THRESHOLD = 100;

            @Override
            public boolean onDoubleTap(MotionEvent e) {
                isAscending = !isAscending;
                updateDisplay();
                String orderText = isAscending ? "по возрастанию" : "по убыванию";
                Toast.makeText(
                        ResultActivity.this,
                        "Жест (двойной тап): сортировка " + orderText,
                        Toast.LENGTH_SHORT
                ).show();
                return true;
            }

            @Override
            public boolean onFling(MotionEvent e1, MotionEvent e2, float velocityX, float velocityY) {
                if (e1 == null) {
                    return false;
                }
                float diffX = e2.getX() - e1.getX();
                float diffY = e2.getY() - e1.getY();
                if (Math.abs(diffX) > Math.abs(diffY)
                        && Math.abs(diffX) > SWIPE_THRESHOLD
                        && Math.abs(velocityX) > SWIPE_VELOCITY_THRESHOLD) {
                    if (diffX > 0) {
                        Toast.makeText(
                                ResultActivity.this,
                                "Жест (свайп вправо): назад",
                                Toast.LENGTH_SHORT
                        ).show();
                        finish();
                        return true;
                    }
                }
                return false;
            }
        });

        rootLayout.setOnTouchListener((v, event) -> {
            gestureDetector.onTouchEvent(event);
            return true;
        });
    }

    @Override
    public boolean dispatchTouchEvent(MotionEvent ev) {
        gestureDetector.onTouchEvent(ev);
        return super.dispatchTouchEvent(ev);
    }

    private void updateDisplay() {
        tvOriginal.setText(formatArray(originalNumbers));

        int[] sortedArray = Arrays.copyOf(originalNumbers, originalNumbers.length);
        selectionSort(sortedArray, isAscending);

        String orderName = isAscending ? "по возрастанию" : "по убыванию";
        tvSortOrderLabel.setText("Отсортированный массив (" + orderName + "):");
        tvSorted.setText(formatArray(sortedArray));
    }

    private String formatArray(int[] arr) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < arr.length; i++) {
            if (i > 0) {
                sb.append(", ");
            }
            sb.append(arr[i]);
        }
        return sb.toString();
    }

    private void selectionSort(int[] arr, boolean ascending) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int targetIdx = i;
            for (int j = i + 1; j < n; j++) {
                boolean condition = ascending ? (arr[j] < arr[targetIdx]) : (arr[j] > arr[targetIdx]);
                if (condition) {
                    targetIdx = j;
                }
            }
            if (targetIdx != i) {
                int temp = arr[i];
                arr[i] = arr[targetIdx];
                arr[targetIdx] = temp;
            }
        }
    }
}
