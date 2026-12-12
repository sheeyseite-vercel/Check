package com.check.debts;

import android.app.Activity;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.ContactsContract;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Opens the system contact picker and returns the chosen name and phone. No contacts permission is needed. */
@CapacitorPlugin(name = "PhonePicker")
public class PhonePickerPlugin extends Plugin {

  @PluginMethod
  public void pick(PluginCall call) {
    Intent intent = new Intent(Intent.ACTION_PICK, ContactsContract.CommonDataKinds.Phone.CONTENT_URI);
    startActivityForResult(call, intent, "onPicked");
  }

  @ActivityCallback
  protected void onPicked(PluginCall call, ActivityResult result) {
    if (call == null) {
      return;
    }
    if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null) {
      call.reject("cancelled");
      return;
    }
    Uri uri = result.getData().getData();
    Cursor cursor = null;
    try {
      cursor = getContext().getContentResolver().query(
        uri,
        new String[] {
          ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME,
          ContactsContract.CommonDataKinds.Phone.NUMBER
        },
        null,
        null,
        null
      );
      if (cursor != null && cursor.moveToFirst()) {
        JSObject out = new JSObject();
        out.put("name", cursor.getString(0));
        out.put("phone", cursor.getString(1));
        call.resolve(out);
      } else {
        call.reject("empty");
      }
    } catch (Exception e) {
      call.reject("error");
    } finally {
      if (cursor != null) {
        cursor.close();
      }
    }
  }
}
