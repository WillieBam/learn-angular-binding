import { Component } from '@angular/core';
import { RouterOutlet} from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'lab-binding';

  myAge = 40;

  getAgeMessage (age: number): string {
    if (age < 30) {
      return 'less than 30: I am sooo young.';
    } else if (age <= 50) {
      return 'between 31 and 50 : I am middle aged.';
    } else {
      return 'more than 51: I am soooo old.';
    }
  }

  // property binding
  socialMediaSite = 'learn.dreamcatcher.asia/login/canvas'
  myOpenStyle = "_self"

  // class binding
  isBlue = false
  isDotted = true
  isSmol= true
  aStyle = "eww medium"
  arrayOfBlues = ["eww", "medium"]
  Blues = {
    dottedBorder: false,
    koko: false,
  }

  // style binding
  fontFam = "Courier, monospace"
  styleBindQ2 = "margin:10px; padding:10px; border:1px solid navy;"
  styleBindQ3 = {
    border: "2px solid brown",
    "border-radius": "20px",
    "margin": "10px",
    "padding": "10px",
    "text-align": "center",
  }

  // event binding
  eventBindFunc(event: Event) {
    let inp = event.target as HTMLInputElement;
    console.log("The value of the radio is:",  + inp.value)
    console.log("is the radio button selected?:" + inp.checked)
  }

  eventBindFunc1(h: HTMLInputElement) {
    console.log("The value of the radio is:", + h.value)
    console.log("is the radio button selected?:"+h.checked)
  }

  // Combination of All Binding Techniques
  yourName = ""
  yourAge = 0
  isColored = false
  loginSite = 'learn.dreamcatcher.asia/login/canvas'
  
  processName(h: HTMLInputElement) {
    this.yourName = h.value
  }

  processAge() {
  this.yourAge ++;
  }


  radioValue = "";


}


