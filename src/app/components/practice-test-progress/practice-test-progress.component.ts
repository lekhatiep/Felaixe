import { Component, DestroyRef, inject, Input, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ExamService } from '../../services/exam.service';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-practice-test-progress',
  standalone: true,
  imports: [MatIcon],
  templateUrl: './practice-test-progress.component.html',
  styleUrl: './practice-test-progress.component.scss',
})
export class PracticeTestProgressComponent implements OnInit {
  @Input() isStarted: boolean = false;
  private examService = inject(ExamService);
  private destroyRef = inject(DestroyRef);
  displayTimer: string = '';
  widthProgress: number = 100;
  isDanger: boolean = false;
  answeredCount: number = 0;
  totalQuestions: number = this.examService.currentMultiplier * 30;
  countDownTimerID: number = 0;

  ngOnInit(): void {
    if (this.isStarted == true) {
    }
    this.examService.changedQuizState$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.answeredCount = this.examService.loadQuizStateAns().length;
      });
    this.timer(1800); // 30p * 60
  }

  timer(totalSeconds: number) {
    let initSeconds = totalSeconds;
    let minute: number = Math.floor(totalSeconds / 60);
    let textSec: any = '0';
    let seconds = totalSeconds % 60;
    const prefix = minute < 10 ? '0' : '';

    this.countDownTimerID = setInterval(() => {
      if (seconds != 0) {
        seconds--;
      } else {
        seconds = 59;
      }
      totalSeconds--;
      this.widthProgress = (totalSeconds * 100) / initSeconds;

      if (this.widthProgress < 30) {
        console.log('warning');

        this.isDanger = true;
      }

      if (seconds < 10) {
        textSec = '0' + seconds;
      } else {
        textSec = seconds;
      }

      this.displayTimer = `${prefix}${Math.floor(totalSeconds / 60)} : ${textSec}`;

      if (totalSeconds === 0 && Math.floor(totalSeconds / 60) == 0) {
        console.log('FINISHED');
        this.examService.setTimer(totalSeconds);
        clearInterval(this.countDownTimerID);
      }
    }, 1000);
  }

  ngOnDestroy() {
    //console.log(this.countDownTimerID);
    
    clearInterval(this.countDownTimerID);
  }
}
