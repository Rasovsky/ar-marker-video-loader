import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MarkerDetectionPage } from './marker-detection.page';

const routes: Routes = [
  {
    path: '',
    component: MarkerDetectionPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MarkerDetectionPageRoutingModule {}
