/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/mycalculatordapp.json`.
 */
export type Mycalculatordapp = {
  "address": "EcuzfiB6397deniEEj18zRkYL1hUtEyWAQsJRAdSgQid",
  "metadata": {
    "name": "mycalculatordapp",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "add",
      "discriminator": [
        41,
        249,
        249,
        146,
        197,
        111,
        56,
        181
      ],
      "accounts": [
        {
          "name": "calculator",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "a",
          "type": "i64"
        },
        {
          "name": "b",
          "type": "i64"
        }
      ]
    },
    {
      "name": "create",
      "discriminator": [
        24,
        30,
        200,
        40,
        5,
        28,
        7,
        119
      ],
      "accounts": [
        {
          "name": "calculator",
          "writable": true,
          "signer": true
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "initMessage",
          "type": "string"
        }
      ]
    },
    {
      "name": "divide",
      "discriminator": [
        20,
        209,
        165,
        165,
        178,
        152,
        253,
        210
      ],
      "accounts": [
        {
          "name": "calculator",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "a",
          "type": "i64"
        },
        {
          "name": "b",
          "type": "i64"
        }
      ]
    },
    {
      "name": "multiply",
      "discriminator": [
        110,
        145,
        192,
        50,
        23,
        151,
        245,
        130
      ],
      "accounts": [
        {
          "name": "calculator",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "a",
          "type": "i64"
        },
        {
          "name": "b",
          "type": "i64"
        }
      ]
    },
    {
      "name": "subtract",
      "discriminator": [
        205,
        116,
        109,
        140,
        76,
        83,
        72,
        208
      ],
      "accounts": [
        {
          "name": "calculator",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "a",
          "type": "i64"
        },
        {
          "name": "b",
          "type": "i64"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "calculator",
      "discriminator": [
        80,
        0,
        174,
        128,
        205,
        194,
        157,
        29
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "divisionByZero",
      "msg": "Cannot divide by zero"
    }
  ],
  "types": [
    {
      "name": "calculator",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "greeting",
            "type": "string"
          },
          {
            "name": "result",
            "type": "i64"
          },
          {
            "name": "reminder",
            "type": "i64"
          }
        ]
      }
    }
  ]
};
